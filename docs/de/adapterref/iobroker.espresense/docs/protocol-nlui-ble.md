---
chapters: {"pages":{"en/adapterref/iobroker.espresense/README.md":{"title":{"en":"ioBroker.espresense"},"content":"en/adapterref/iobroker.espresense/README.md"},"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md":{"title":{"en":"Protocol nlui-ble, version 1"},"content":"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md
title: Protokoll nlui-ble, Version 1
hash: wH4YcKW8vNlvLMSXAMGqVFO4H8ttpbVeyd+t6ttRuak=
---
# Protokoll nlui-ble, Version 1

Spezifikation für Firmware, die ein Gerät in einen Bluetooth-Low-Energy-Empfänger des ioBroker-Adapters
[espresense](/#/adapters/espresense) verwandelt. Sie ist so geschrieben, dass sie allein anhand dieser Datei umgesetzt werden kann, von einer Person oder von einer KI.

- **Status:** experimentell. Version 1 kann noch optionale Felder erhalten; alles, was ein Gerät zum Absturz bringt, bekommt eine neue Version.
- **Benötigt:** Version 2.2.0 des Adapters oder neuer, mit eingeschalteter Option _Empfänger mit eigener Firmware_ im Tab
  _Erweitert_. Die NSPanels (Tasmota-Treiber) sprechen dasselbe Protokoll über ihre eigene Verbindung.
- **Durch Tests abgesichert:** jedes Beispiel, jede Feldtabelle und jeder Testvektor in dieser Datei wird gegen den Adapter geprüft: `src/lib/panel-protocol.test.ts`. Eine Änderung dieser Datei ohne Änderung des Adapters schlägt dort fehl, und umgekehrt.

Die Wörter MUST, SHOULD und MAY sind so zu verstehen, wie in RFC 2119 beschrieben.

## 1. Rollen

| Rolle       | Wer                          | Tut                                                                                                                                         |
| ----------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Scanner** | das Gerät mit Ihrer Firmware | hört das Bluetooth-Low-Energy-Advertising ab, zählt die rohen Signalstärken je Adresse und meldet sie                                       |
| **Adapter** | ioBroker.espresense          | entscheidet, welche Adressen gemeldet werden, erkennt die Geräte hinter diesen Adressen, filtert, glättet, berechnet Entfernungen und Räume |

Der Scanner muss nie wissen, was ein Gerät ist. Er erhält keine Schlüssel. Die Schlüssel von Telefonen mit wechselnden Adressen (iPhones)
stammen von der Anmeldung an einem ESPresense-Knoten: Eine Installation mit reinen Scannern erkennt nur Geräte mit einer
festen Identität, z. B. Beacons. Wenn Ihre Firmware Geräte selbst identifizieren kann, benötigen Sie dieses Protokoll nicht:
Veröffentlichen Sie `espresense/devices/<device id>/<node>` so, wie es ein ESPresense-Knoten tut.

## 2. Transport

- MQTT 3.1.1, der Broker, den die ESPresense-Knoten verwenden (der im Adapter integrierte oder Ihr eigener). QoS 0 für alles.
  Das Last-Will-Paket ist keine Nachricht dieses Protokolls: Es geht an das eigene Topic des Geräts (`info.lwt`) mit beliebiger QoS,
  der Adapter abonniert es mit QoS 0.
- Topic: `nlui-ble/<id>/<kind>`. Das Präfix ist fest vorgegeben.
- `<id>`: genau 12 Kleinbuchstaben-Hexzeichen, die sich für das Gerät nie ändern und auf dem Broker eindeutig sind, meist die Wi-Fi-MAC ohne Trennzeichen. Der Adapter ignoriert jede andere Form.
- Nutzlast: kompaktes JSON in UTF-8, **höchstens 1000 Byte pro Nachricht** in beiden Richtungen. Was nicht hineinpasst, MUSS auf mehrere Nachrichten derselben Art aufgeteilt werden.
- Ein Empfänger MUSS Felder ignorieren, die er nicht kennt. Ein Scanner DARF KEIN `cfg` mit einer anderen `v` als 1 verarbeiten.
- Genau ein Adapter steuert einen Scanner. Zwei Steuerungen auf einem Broker überschreiben gegenseitig ihre `cfg`.

| Art    | Richtung          | Retained | Wann                                                                |
| ------ | ----------------- | -------- | ------------------------------------------------------------------- |
| `info` | Scanner → Adapter | Ja       | bei jeder MQTT-Verbindung                                           |
| `new`  | Scanner → Adapter | NEIN     | eine Adresse braucht eine Entscheidung                              |
| `rssi` | Scanner → Adapter | NEIN     | alle `iv` ms, solange es etwas zu melden gibt                       |
| `stat` | Scanner → Adapter | NEIN     | alle 60 s und sofort, wenn sich `on` ändert                         |
| `cfg`  | Adapter → Scanner | Ja       | beim Start des Adapters, bei Änderungen, bei einer neuen Verbindung |
| `rule` | Adapter → Scanner | NEIN     | Entscheidungen, angefragt oder nicht                                |

Der Scanner abonniert `nlui-ble/<id>/cfg` und `nlui-ble/<id>/rule`. Mit einer Zugriffskontrollliste braucht er Schreibrechte für seine vier Arten und Leserechte für diese beiden.

## 3. Gemeinsame Werte

- **Adressschlüssel `a`:** Zeichenkette aus 13 Zeichen: die BLE-Adresse als 12 Kleinbuchstaben-Hexzeichen, höchstwertiges Byte zuerst (die Reihenfolge, in der Adressen üblicherweise angezeigt werden), gefolgt von einer Ziffer für den Adresstyp: `0` öffentlich, `1` zufällig, `2` öffentliche Identität, `3` zufällige Identität.
- **Epoche `e`:** positive ganze Zahl, vom Adapter vergeben; sie wächst nur. Eine neue Epoche bedeutet: Alle Entscheidungen müssen erneut angefragt werden.
- **RSSI:** ganze Zahl in dBm, wie gemessen, ohne jede Korrektur.
- **Nutzlast eines Pakets:** die empfangenen AD-Strukturen als Kleinbuchstaben-Hex ohne Trennzeichen: die Advertising-Daten, gefolgt von der Scan-Antwort, falls der Scanner aktiv scannt. Höchstens 62 Byte.

## 4. Scanner an Adapter

### 4.1 `info`

<!-- example:info -->

```json
{"v":1,"mac":"d8132a4b26cc","ip":"192.168.1.112","name":"Hall","model":"my-speaker","lwt":"speaker_hall/tele/LWT","fw":"1.0.0","boot":1734600000,"slots":128}
```

| Feld    | Typ          | Erforderlich | Bedeutung                                                                                                                                                                                 |
| ------- | ------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v`     | ganze Zahl   | Ja           | Version des Protokolls, `1`. Der Adapter ignoriert einen Scanner mit einem anderen Wert                                                                                                   |
| `mac`   | Zeichenkette | NEIN         | erneut das `<id>`, nicht ausgewertet                                                                                                                                                      |
| `name`  | Zeichenkette | NEIN         | Name des Geräts; der Vorschlag für den Namen seines Raums                                                                                                                                 |
| `ip`    | Zeichenkette | NEIN         | IP-Adresse, nur zur Anzeige                                                                                                                                                               |
| `model` | Zeichenkette | NEIN         | Art des Geräts, höchstens 32 Zeichen, angezeigt als Firmware des Empfängers. Die NSPanels senden stattdessen `drv` (Version ihres Treibers) und zählen als `nspanel`                      |
| `lwt`   | Zeichenkette | NEIN         | vollständiges Topic des Last Will des Geräts. Seine Nutzlasten MÜSSEN genau `Online` und `Offline` sein (wie bei Tasmota). Ohne dieses wird ein Ausfall nach 150 s ohne Nachricht bemerkt |
| `fw`    | Zeichenkette | NEIN         | Version der Firmware, nur zur Anzeige                                                                                                                                                     |
| `boot`  | ganze Zahl   | NEIN         | beliebige Zahl, die sich bei jedem Start des Geräts ändert; erlaubt dem Adapter, einen Neustart zu erkennen                                                                               |
| `slots` | ganze Zahl   | NEIN         | Größe der Adresstabelle                                                                                                                                                                   |
| `adv`   | ganze Zahl   | NEIN         | `1`: das Gerät kann ein eigenes Beacon senden, siehe 8                                                                                                                                    |

### 4.2 `new`

<!-- example:new -->

```json
{"e":7,"d":[["4c11223344551",-67,"02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5"]]}
```

| Feld | Typ        | Erforderlich | Bedeutung                                                                                       |
| ---- | ---------- | ------------ | ----------------------------------------------------------------------------------------------- |
| `e`  | ganze Zahl | Ja           | Epoche des verwendeten `cfg`                                                                    |
| `d`  | Array      | Ja           | Einträge `[a, rssi, payload]`: Adressschlüssel, Signalstärke dieses Pakets, Nutzlast des Pakets |

Regeln für den Scanner:

1. Eine Adresse wird erstmals gemeldet, wenn mindestens `cfg.hits` Pakete gesehen wurden und mindestens eines davon `cfg.minrssi` oder mehr hatte.
2. Jede neue **Form** (siehe 6) einer Adresse wird einmal gemeldet, höchstens 4 Formen je Adresse und Epoche, auch nachdem eine Entscheidung getroffen wurde.
3. Ohne Entscheidung fragt der Scanner nach 5, 15 und 60 Sekunden erneut nach, danach alle 5 Minuten.
4. Höchstens 10 Einträge pro Sekunde über alle Adressen.

### 4.3 `rssi`

<!-- example:rssi -->

```json
{"e":7,"iv":1000,"d":[["4c11223344551",9,-67,120]]}
```

| Feld | Typ        | Erforderlich | Bedeutung                                     |
| ---- | ---------- | ------------ | --------------------------------------------- |
| `e`  | ganze Zahl | Ja           | Epoche des verwendeten `cfg`                  |
| `iv` | ganze Zahl | NEIN         | das verwendete Intervall in ms, Standard 1000 |
| `d`  | Array      | Ja           | Einträge `[a, n, median, age]`                |

| Eintrag  | Typ          | Bedeutung                                                                                                                                     |
| -------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `a`      | Zeichenkette | Adressschlüssel                                                                                                                               |
| `n`      | ganze Zahl   | Pakete seit der letzten Meldung dieser Adresse                                                                                                |
| `median` | ganze Zahl   | Median ihrer RSSI-Werte in dBm. Bei einer geraden Anzahl von Werten der Mittelwert der beiden mittleren, abgerundet (-67 und -68 ergeben -68) |
| `age`    | ganze Zahl   | Millisekunden seit dem letzten Paket, gemessen beim Senden der Nachricht                                                                      |

Regeln für den Scanner:

1. Nur Adressen mit der Entscheidung _melden_ und mindestens einem Paket seit ihrer letzten Meldung.
2. Wäre `d` leer, wird nichts gesendet.
3. Ruhemodus: Unterscheidet sich der Median höchstens um 2 dB von dem zuletzt für diese Adresse gemeldeten Wert, DARF der Scanner bis zu `cfg.quiet` ms warten; `n` und `median` decken dann die gesamte Zeit ab.
4. `n` zählt alle Pakete. Der Median DARF nur aus den neuesten davon gebildet werden (der Tasmota-Treiber behält 32).
5. Messwerte, die während eines Verbindungsverlusts von MQTT gesammelt wurden, werden verworfen und nicht später mit einem größeren `age` gesendet: `n` beginnt
   mit der Verbindung erneut.

### 4.4 `stat`

<!-- example:stat -->

```json
{"up":86400,"heap":92000,"adv":5321,"lost":0,"used":41,"rep":5,"on":1,"e":7}
```

| Feld   | Typ        | Erforderlich | Bedeutung                                                                                                                                      |
| ------ | ---------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `up`   | ganze Zahl | NEIN         | Sekunden seit dem Start. Ein Wert, der kleiner ist als der letzte, teilt dem Adapter mit, dass das Gerät neu gestartet wurde                   |
| `on`   | ganze Zahl | Ja           | `1` scannt, `0` scannt nicht (kein `cfg`, `cfg.on` = 0 oder vom Gerät selbst pausiert)                                                         |
| `heap` | ganze Zahl | NEIN         | freier Speicher in Bytes                                                                                                                       |
| `adv`  | ganze Zahl | NEIN         | empfangene Pakete seit dem letzten `stat`                                                                                                      |
| `lost` | ganze Zahl | NEIN         | verworfene Pakete seit dem letzten `stat`                                                                                                      |
| `used` | ganze Zahl | NEIN         | belegte Slots der Adresstabelle                                                                                                                |
| `rep`  | ganze Zahl | NEIN         | Adressen mit der Entscheidung _report_                                                                                                         |
| `e`    | ganze Zahl | NEIN         | Epoche des derzeit verwendeten `cfg`. Empfohlen: Ohne sie weiß der Adapter nur, dass sein `cfg` eingetroffen ist, wenn `new` oder `rssi` kommt |
| `tx`   | ganze Zahl | NEIN         | Bursts des eigenen Beacons, die der Controller seit dem letzten `stat` akzeptiert hat, siehe 8                                                 |
| `win`  | ganze Zahl | NEIN         | Anteil der Zeit in Prozent, in der der Scanner tatsächlich zuhört, sofern nicht `cfg.win`. Wird nicht ausgewertet, dient der Diagnose          |

## 5. Adapter an Scanner

### 5.1 `cfg`

<!-- example:cfg -->

```json
{"v":1,"e":7,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}
```

<!-- table:cfg -->

| Feld      | Typ        | Standard | Reichweite   | Bedeutung                                                                                                 |
| --------- | ---------- | -------- | ------------ | --------------------------------------------------------------------------------------------------------- |
| `v`       | ganze Zahl | –        | 1            | Version des Protokolls                                                                                    |
| `e`       | ganze Zahl | –        | ≥ 1          | Epoche                                                                                                    |
| `on`      | ganze Zahl | 0        | 0/1          | `0` = nicht scannen                                                                                       |
| `win`     | ganze Zahl | 75       | 50–100       | Anteil der Zeit in Prozent, in der der Scanner zuhört; ein Hinweis, siehe Regel 5                         |
| `iv`      | ganze Zahl | 1000     | 500–10000    | Intervall der `rssi`-Nachrichten in ms                                                                    |
| `quiet`   | ganze Zahl | 3000     | `iv`–10000   | längstes Intervall im Ruhemodus in ms                                                                     |
| `minrssi` | ganze Zahl | -95      | -100 bis -40 | Filter für neue Adressen in dBm                                                                           |
| `hits`    | ganze Zahl | 2        | 1–10         | Pakete, bevor eine neue Adresse gemeldet wird                                                             |
| `forget`  | ganze Zahl | 150      | 30–3600      | Adresse nach dieser Anzahl Sekunden ohne Paket vergessen                                                  |
| `adv`     | ganze Zahl | 0        | 0, 2–3600    | Sekunden zwischen zwei Beacons, `0` = nicht senden; wird nur an einen Scanner mit `info.adv` = 1 gesendet |

Regeln für den Scanner:

1. Ein fehlendes Feld erhält seinen Standardwert. Ein Wert außerhalb seines Bereichs wird auf den Bereich begrenzt, nicht abgelehnt.
2. **Ohne ein `cfg` seit seinem Start DARF der Scanner NICHT scannen.** Er DARF `cfg` NICHT im Flash speichern: Der Broker liefert
   die retained Nachricht nach jeder Verbindung erneut. Ein Verlust der MQTT-Verbindung nimmt das `cfg` NICHT weg: Der Scanner behält
   das letzte, bis ein neues eintrifft. Ein `cfg` mit leerer Payload (die retained Nachricht wurde gelöscht) gilt als
   `on` = 0.
3. `cfg` mit nur `v`, `e` und `on` = 0 schaltet den Scanner aus.
4. Ein `cfg` mit einer neuen `e`: siehe 7.2.
5. `win` ist ein Hinweis. Ein Scanner DARF einen geringeren Anteil abhören, wenn sein Funkmodul es erfordert, z. B. ein Chip, der sich ein Funkmodul
   für WLAN und BLE teilt und oberhalb von 50 % Pakete verliert. Er SOLLTE dann den tatsächlich genutzten Anteil als `stat.win` melden.

### 5.2 `rule`

<!-- example:rule -->

```json
{"e":7,"r":[["4c11223344551",1,0],["7a99887766551",0,3600]]}
```

| Feld | Typ        | Erforderlich | Bedeutung                                                                                                                            |
| ---- | ---------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `e`  | ganze Zahl | Ja           | Epoche, zu der diese Entscheidungen gehören. Der Scanner MUSS die gesamte Nachricht verwerfen, wenn sie nicht die Epoche ihres `cfg` |
| `r`  | Array      | Ja           | Einträge `[a, action, ttl]`                                                                                                          |

| Eintrag  | Typ          | Bedeutung                                                                                                            |
| -------- | ------------ | -------------------------------------------------------------------------------------------------------------------- |
| `a`      | Zeichenkette | Adressschlüssel                                                                                                      |
| `action` | ganze Zahl   | `1` report, `0` ignore, `2` alle Formen dieser Adresse noch einmal senden (die Entscheidung bleibt unverändert)      |
| `ttl`    | ganze Zahl   | Sekunden, bis der Scanner diese Adresse erneut abfragt; `0` = die Entscheidung gilt, solange die Adresse bekannt ist |

Eine spätere Entscheidung ersetzt eine frühere. Der Adapter DARF auch ungefragt entscheiden. Ein `rule` für eine Adresse, die der Scanner
nicht kennt, wird ignoriert.

## 6. Die Form eines Pakets

Ein Gerät kann nacheinander verschiedene Pakete senden, z. B. einen iBeacon und seinen Namen. Der Adapter muss jede Art einmal sehen, aber nicht jedes Paket mit einem neuen Zähler darin.
Zwei Pakete haben dieselbe Form, wenn Folgendes für alle ihre AD-Strukturen in der Reihenfolge des Pakets gleich ist:

- der AD-Typ, und
- bei Herstellerdaten (`0xFF`): die Firmen-ID und das Byte danach (3 Byte); bei einem iBeacon (Daten beginnen mit
  `4c 00 02 15`) stattdessen die ersten 24 Byte: außerdem UUID, Major und Minor, aber nicht das Power-Byte,
- bei Service-Daten: die UUID, d. h. 2 Byte für `0x16`, 4 für `0x20`, 16 für `0x21`,
- bei jedem anderen Typ nur den Typ selbst.

Eine Länge von 0 beendet das Paket. Ein abgeschnittenes Paket wird mit dem ausgewertet, was davon übrig ist. Wie der Scanner eine Form speichert, ist seine eigene Sache, z. B. als Hash dieser Bytes.

Referenz in JavaScript, `test/scanner-form.js`:

<!-- code:form -->

```js
function formOf(hex) {
    const bytes = Buffer.from(hex, 'hex');
    const parts = [];
    let pos = 0;
    while (pos + 1 < bytes.length && bytes[pos] !== 0) {
        // the length counts the type byte; a cut off packet ends with what is left
        const field = Math.min(bytes[pos], bytes.length - pos - 1);
        const type = bytes[pos + 1];
        const data = bytes.subarray(pos + 2, pos + 1 + field);
        let want = 0;
        if (type === 0xff) {
            // company id and the byte after it; for an iBeacon also UUID, major and minor, not the power byte
            const iBeacon = data.length >= 4 && data.subarray(0, 4).toString('hex') === '4c000215';
            want = iBeacon ? 24 : 3;
        } else if (type === 0x16) {
            want = 2; // service data, 16 bit UUID
        } else if (type === 0x20) {
            want = 4; // 32 bit UUID
        } else if (type === 0x21) {
            want = 16; // 128 bit UUID
        }
        parts.push(`${type.toString(16)}:${data.subarray(0, want).toString('hex')}`);
        pos += 1 + field;
    }
    return parts.join(' ');
}
```

Testvektoren: `a` und `b` sind Nutzlasten, `same` gibt an, ob sie dieselbe Form haben.

<!-- vectors:form -->

```json
[
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002aa", "same": true, "why": "iBeacon: the power byte does not count"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeefe00010002c5", "same": false, "why": "iBeacon: another UUID"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00030002c5", "same": false, "why": "iBeacon: another major"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00010004c5", "same": false, "why": "iBeacon: another minor"},
    {"a": "02011a07ff4c0010050111", "b": "02011a07ff4c00100502ff", "same": true, "why": "manufacturer data: changing readings"},
    {"a": "02011a07ff4c0010050111", "b": "02011a07ff4c000c050111", "same": false, "why": "manufacturer data: the byte after the company id"},
    {"a": "05ff59000102", "b": "05ff5a000102", "same": false, "why": "manufacturer data: another company id"},
    {"a": "05161a180102", "b": "05161a180909", "same": true, "why": "service data, 16 bit UUID: changing readings"},
    {"a": "05161a180102", "b": "05161b180102", "same": false, "why": "service data: another 16 bit UUID"},
    {"a": "0720aabbccdd0102", "b": "0720aabbccdd0304", "same": true, "why": "service data, 32 bit UUID: changing readings"},
    {"a": "0720aabbccdd0102", "b": "0720aabbccde0102", "same": false, "why": "service data: another 32 bit UUID"},
    {"a": "122100112233445566778899aabbccddeeff01", "b": "122100112233445566778899aabbccddeeff02", "same": true, "why": "service data, 128 bit UUID: changing readings"},
    {"a": "122100112233445566778899aabbccddeeff01", "b": "122100112233445566778899aabbccddee0001", "same": false, "why": "service data: another 128 bit UUID"},
    {"a": "02011a0409414243", "b": "02011a0409444546", "same": true, "why": "a name counts only as its type"},
    {"a": "02011a0409414243", "b": "02011a", "same": false, "why": "one more AD structure"},
    {"a": "02011a", "b": "02011a0000", "same": true, "why": "a zero length ends the packet"},
    {"a": "1f", "b": "", "same": true, "why": "cut off: a length without a type"},
    {"a": "02ff", "b": "", "same": false, "why": "cut off: a type without data still counts"}
]
```

## 7. Verhalten des Scanners

### 7.1 Zustände des Geräts

| Zustand             | Zustand                                        | Scannt | Sendet                                   |
| ------------------- | ---------------------------------------------- | ------ | ---------------------------------------- |
| keine Konfiguration | kein `cfg` seit dem Start des Geräts           | NEIN   | `info`, `stat` mit `on` 0                |
| aus                 | `cfg.on` = 0 oder ein `cfg` mit leerer Payload | NEIN   | `info`, `stat` mit `on` 0                |
| scannt              | `cfg.on` = 1                                   | Ja     | `info`, `stat` mit `on` 1, `new`, `rssi` |

Bei jeder MQTT-Verbindung: den Last-Will-Status und `info` veröffentlichen, `cfg` und `rule` abonnieren. Ein Neustart leert
die Adresstabelle; alles wird erneut angefragt. Messwerte und Fragen, die vor `cfg.on` = 0 gesammelt wurden und eintrafen, DÜRFEN
trotzdem gesendet werden; der Adapter wertet sie aus.

### 7.2 Zustände einer Adresse

| Zustand       | Erreicht durch                                      | Der Scanner                                                   |
| ------------- | --------------------------------------------------- | ------------------------------------------------------------- |
| unentschieden | die ersten Pakete haben den Filter aus 4.2 passiert | fragt mit `new` an, wiederholt wie in 4.2, meldet kein `rssi` |
| report        | `rule` mit Aktion 1                                 | meldet `rssi`                                                 |
| ignore        | `rule` mit Aktion 0                                 | meldet nichts                                                 |

| Ereignis                                | Wirkung                                                                                                                                                                                                                                                                      |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ttl` einer Entscheidung ist abgelaufen | die Entscheidung bleibt in Kraft, die Adresse wird erneut mit `new` abgefragt                                                                                                                                                                                                |
| `rule` mit Aktion 2                     | alle Formen der Adresse werden noch einmal mit `new` gesendet                                                                                                                                                                                                                |
| `cfg` mit einer neuen Epoche            | Jede Adresse behält vorerst ihre Entscheidung und wird ohne Lücke weiter gemeldet, wird jedoch erneut abgefragt; `new` und `rssi` übertragen die neue Epoche sofort. Eine Adresse, die keine neue Entscheidung erhält, behält die alte und wird wie in 4.2 erneut abgefragt. |
| Kein Paket für `cfg.forget` Sekunden    | Die Adresse und ihre Entscheidung werden vergessen.                                                                                                                                                                                                                          |
| Die Tabelle ist voll.                   | Zuerst werden ignorierte Adressen ersetzt, danach unentschiedene, jeweils diejenige, die am längsten nicht gesehen wurde. Eine Adresse mit der Entscheidung _report_ wird niemals durch eine unentschiedene ersetzt.                                                         |
| die MQTT-Verbindung verloren geht       | der Scanner scannt mit seinem `cfg` und seinen Entscheidungen weiter. Messwerte aus dieser Zeit werden verworfen (4.3). Nach der neuen Verbindung DARF er seine offenen Fragen sofort erneut stellen                                                                         |
| Der Adapter ist offline.                | Nichts ändert sich: Der Scanner meldet nach seinen Entscheidungen und fragt weiterhin mit der langsamen Rate ab.                                                                                                                                                             |

## 8. Eigenes Beacon (optional)

Ein Scanner, der auch senden kann, meldet `info.adv` = 1. Ist `cfg.adv` größer als 0 und scannt der Scanner, sendet er alle `cfg.adv` Sekunden (jedes Intervall um bis zu ±10 % variiert, damit mehrere Geräte nicht gleichzeitig senden) einen Burst
aus 3 Werbepaketen im Abstand von etwa 20 ms, oder so eng beieinander, wie der Controller es akzeptiert (vor Bluetooth 5.0 sind das 100 ms):

- iBeacon-Format, nicht verbindbar, mit der festen öffentlichen Adresse des Geräts,
- UUID `6e6c7569-2d62-6c65-2d70-616e656c7631` für alle Geräte,
- major = Bytes 3 und 4 von `<id>`, minor = Bytes 5 und 6 (die letzten 8 Hexadezimalzeichen),
- Leistungsbyte -59, wird nicht ausgewertet.

Die anderen Empfänger hören es, und der Adapter berechnet daraus den Pegel zwischen den Empfängern. Das Scannen DARF NICHT beeinträchtigt werden.

## 9. Was der Adapter tut (zur Orientierung)

- Er antwortet auf `info` mit `cfg`. Wird `cfg` nicht durch eine Nachricht mit der aktuellen Epoche bestätigt, sendet er es erneut, nicht retained, nach 10, 20, 40 … Sekunden, höchstens alle 5 Minuten.
- Er entscheidet anhand der Geräte, die in seinen Einstellungen ausgewählt sind: Ein ausgewähltes Gerät erhält `[a, 1, 0]`, ein erkanntes, aber nicht ausgewähltes Gerät `[a, 0, 0]`, eine nicht erkennbare Adresse `[a, 0, 3600]`.
- Er setzt beim Start und bei Änderungen an Geräten oder Schlüsseln eine neue Epoche.
- Ein Scanner gilt als offline, wenn auf seinem `lwt`-Topic die Nutzlast `Offline` steht oder nach 150 s ohne jede Nachricht. Seine letzten Messwerte bleiben 60 s gültig.
- Das Ausschalten des Scanners in den Einstellungen sendet `cfg` mit `on` = 0, retained.

### Beispiel einer Sitzung

`at` ist die Zeit in Sekunden. Der Adapter wird mit dem iBeacon `00112233-4455-6677-8899-aabbccddeeff`, major 1, minor 2 als einzigem ausgewählten Gerät eingerichtet und mit der Epoche 1800000000 gestartet. Der letzte Schritt zeigt die Wiederholung von `cfg` nach einer Nachricht mit einer alten Epoche.

<!-- vectors:session -->

```json
[
    {"at":0,"from":"scanner","kind":"info","payload":{"v":1,"mac":"d8132a4b26cc","ip":"192.168.1.112","name":"Hall","model":"my-speaker","lwt":"speaker_hall/tele/LWT","fw":"1.0.0","boot":1734600000,"slots":128}},
    {"at":0,"from":"adapter","kind":"cfg","retained":true,"payload":{"v":1,"e":1800000000,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}},
    {"at":0,"from":"scanner","kind":"new","payload":{"e":1800000000,"d":[["c000000000011",-67,"1aff4c00021500112233445566778899aabbccddeeff00010002c5"],["c000000000021",-70,"03095456"],["7a99887766551",-80,"020106"]]}},
    {"at":0,"from":"adapter","kind":"rule","retained":false,"payload":{"e":1800000000,"r":[["c000000000011",1,0],["c000000000021",0,0],["7a99887766551",0,3600]]}},
    {"at":1,"from":"scanner","kind":"rssi","payload":{"e":1800000000,"iv":1000,"d":[["c000000000011",9,-67,120]]}},
    {"at":2,"from":"scanner","kind":"stat","payload":{"up":60,"heap":92000,"adv":5321,"lost":0,"used":3,"rep":1,"on":1,"e":1800000000}},
    {"at":20,"from":"scanner","kind":"new","payload":{"e":1799999995,"d":[["c000000000031",-60,"020106"]]}},
    {"at":20,"from":"adapter","kind":"cfg","retained":false,"payload":{"v":1,"e":1800000000,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}}
]
```

## 10. Checkliste für eine Firmware

- [ ] `<id>` besteht aus 12 Kleinbuchstaben-Hexadezimalzeichen und ändert sich nie.
- [ ] `info` wird bei jeder Verbindung retained veröffentlicht, mit `v` = 1.
- [ ] Das Last Will veröffentlicht genau `Offline`, und `Online` wird bei der Verbindung veröffentlicht, beides auf das Topic in `info.lwt`.
- [ ] kein Scannen vor dem ersten `cfg` nach einem Start, und `cfg` wird nicht im Flash gespeichert
- [ ] Werte von `cfg` außerhalb ihres Bereichs werden begrenzt, fehlende erhalten ihren Standardwert.
- [ ] Adressschlüssel haben 13 Zeichen: die Adresse, höchstwertiges Byte zuerst, danach die Typziffer.
- [ ] Die Formen aus Abschnitt 6 bestehen alle Testvektoren.
- [ ] `new` erst nach `hits` Paketen und einem mit mindestens `minrssi`; wiederholt nach 5, 15, 60 s, danach alle 5 Minuten.
- [ ] `rssi` nur für die Entscheidung _report_, mit Anzahl, Median und Alter.
- [ ] Ein `rule` einer anderen Epoche wird verworfen.
- [ ] Eine neue Epoche behält die alten Entscheidungen, bis neue eintreffen.
- [ ] Keine Nachricht ist länger als 1000 Byte.
- [ ] `stat` alle 60 s und sofort, wenn sich `on` ändert, am besten mit `e`.

## 11. Grenzen von Version 1

- Eine Entscheidung und eine Messreihe je Adresse: Ein Beacon, das mehrere iBeacon-IDs unter einer Adresse sendet, kann nicht getrennt werden.
- Das Präfix `nlui-ble` und die Nutzlasten `Online`/`Offline` sind festgelegt.
- Nichts entfernt einen Scanner: Sein retained `info` und das retained `cfg` bleiben auf dem Broker, bis sie jemand löscht (dazu auf beide Topics eine leere retained Nachricht veröffentlichen).
- Auf der Verbindung des Adapters ist nichts verschlüsselt. Es werden keine Schlüssel gesendet, wohl aber die Adressen und Signalpegel der Geräte.