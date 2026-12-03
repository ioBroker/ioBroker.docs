---
chapters: {"pages":{"en/adapterref/iobroker.mach/README.md":{"title":{"en":"ioBroker.mach"},"content":"en/adapterref/iobroker.mach/README.md"},"en/adapterref/iobroker.mach/docs/PROTOCOL.md":{"title":{"en":"MACH cloud protocol (as used by this adapter)"},"content":"en/adapterref/iobroker.mach/docs/PROTOCOL.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mach/docs/PROTOCOL.md
title: MACH-Cloud-Protokoll (wie es von diesem Adapter verwendet wird)
hash: 1JLmCuzv7XeXqyROZwvW1U8PAX/Ll+6DusUU3qtGHvU=
---
# MACH-Cloud-Protokoll (wie vom Adapter verwendet)

Dieses Dokument beschreibt, was der Adapter benötigt, um über die MACH-Cloud mit einer MACH-Box zu kommunizieren. Es wurde unabhängig für die Interoperabilität erarbeitet und ist weder vollständig noch offiziell. Alles hier Beschriebene kann sich durch ein App- oder Firmware-Update ändern.

Alle Beispiele verwenden Platzhalterwerte. Veröffentlichen Sie niemals Ihre echten `machId`, `sharedSecret`, Tokens oder Mitschnitte.

## 1. Anmeldung

Backend: `https://mach-backend.solvesall.com`. Jede Anfrage ist ein JSON-`POST`, das die Zugangsdaten des Kontos enthält:

```json
{ "auth": { "username": "user@example.com", "password": "…" } }
```

| Schritt | Endpunkt                                                          | Zweck                                                                                                                        |
| ------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1       | `/v0/api/mobile/authenticate`                                     | Zugangsdaten prüfen                                                                                                          |
| 2       | `/v0/api/mobile/syncData` (`payload: {current: [], deleted: []}`) | Liste der gekoppelten Boxen; jeder Eintrag enthält `machId`, `name` und `sharedSecret` (Base64, 16 Byte = AES-128-Schlüssel) |
| 3       | `/v0/api/mach-basic-lte/get-drivers-json`                         | Wertetabelle (siehe § 5)                                                                                                     |
| 4       | `/v0/api/mach-basic/getConfig` (`mach: {machId}`)                 | in dieser Box installierte Treiber                                                                                           |
| 5       | `/v0/lte1/mobile/auth` (`machId`)                                 | `url` (WebSocket) und `token`                                                                                                |

Der Adapter ruft außerdem `getSignedCredentials` und `getReleaseType` wie die App auf; deren Inhalt wird nicht verwendet.

## 2. WebSocket

Verbinden Sie sich mit dem `url` aus Schritt 5 mit den Headern `token: <token>` und `id: <machId>`. Senden Sie den Textframe `GET_SYSTEM_CONNECTED` alle 10 Sekunden als Heartbeat. Alles andere ist binär.

## 3. Framing

Eine Nachricht besteht aus drei Schichten:

```
L0  [00][part][of][ L1 chunk ][FF]          split into chunks (LTE: 1460 bytes)
L1  [01][len:2][msgId][IV:16][CT][CRC-8][FE]
L2  [len:2][msgId][opcode][payload…][CRC-8] + HMAC-SHA1 (20 bytes)
```

- **L0:** Eine einteilige Nachricht beginnt daher mit `00 01 01 01`. Lange Antworten (z. B. der vollständige Zustand) kommen in mehreren Teilen an und müssen in der richtigen Reihenfolge wieder zusammengesetzt werden.
- **L1:** `len` (Big-Endian) ist die Länge des gesamten L1-Frames, von `01` bis `FE`. `IV` + `CT` ist AES-128-CBC mit PKCS#7-Padding, Schlüssel = `sharedSecret`. Die CRC-8 deckt `[len][msgId][IV][CT]` ab.
- **L2** ist der entschlüsselte Klartext. Der HMAC-SHA1 (Schlüssel = `sharedSecret`) deckt alles davor Liegende ab.
- **CRC-8:** Polynom `0xD9`, Startwert `0`, keine Reflexion, kein abschließendes XOR. Eine falsche L1-CRC wird mit L1-Status 3 (`INCORRECT_CRC`) beantwortet, und der Befehl wird ignoriert.

Antworten der Box haben ein Statusbyte nach dem Opcode: `[len:2][msgId][opcode][status][payload…][CRC-8]`. Ein kurzer L1-Fehler sieht so aus: `01 00 07 [msgId] [status] [crc] FE`.

| Code | L1-Status                     | L2-Status                                       |
| ---- | ----------------------------- | ----------------------------------------------- |
| 0    | OK                            | OK                                              |
| 1    | INCORRECT\_MESSAGE\_LENGTH    | INCORRECT\_MESSAGE\_LENGTH                      |
| 2    | INVALID\_APP\_COMMAND         | INVALID\_APP\_COMMAND                           |
| 3    | INCORRECT\_CRC                | PAYLOAD\_NOT\_MATCHING\_SPECIFIED\_APP\_COMMAND |
| 4    | MISSING\_ENCODED\_L2\_MESSAGE | INCORRECT\_CRC                                  |
| 5    | ERROR\_DECODING\_L2\_MESSAGE  | ERROR\_DECODING\_MESSAGE\_USING\_STORED\_SECRET |
| 6    | MISSING\_SHARED\_SECRET       | MEMORY\_ERROR                                   |
| 7    | HMAC\_SIGNATURE\_MISMATCH     | NOT\_IMPLEMENTED                                |
| 8    | MEMORY\_ALLOCATION\_ERROR     | –                                               |

## 4. Vom Adapter verwendete Befehle

`msgId` ist ein Zähler pro Verbindung. Die CRC-8 am Ende von L2 deckt `[len][msgId][opcode][payload]` ab.

| Opcode | Name                             | Payload                                                     |
| ------ | -------------------------------- | ----------------------------------------------------------- |
| `0x05` | GET\_ALL\_DEVICE\_VALUES         | leer → Antwort ist eine Werteliste (§ 5)                    |
| `0x06` | GET\_DEVICE\_VALUE\_FOR\_VALUEID | `[valueId:2]` → Antwort ist eine Werteliste mit diesem Wert |
| `0x07` | SET\_DEVICE\_VALUE\_FOR\_VALUEID | `[valueId:2][value]`, Wert kodiert wie in § 5a              |
| `0x09` | SYSTEM\_RESET                    | leer (Neustart, wie „Restart MACH“ in der App)              |

Während des Handshakes sendet der Adapter außerdem `0x02`, `0x0c`, `0x35` und `0x3c` mit leeren Payloads, wie die App.

**Senden Sie niemals** `0x08` (SET\_DETECTED\_DEVICES - überschreibt die Geräteliste der Box), `0x18` (FACTORY\_RESET) oder `0x19`. Der Adapter hat dafür keinen Codepfad.

Push-Nachrichten der Box verwenden `msgId = 0xFF` und Opcode `0x0B`; ihr Payload ist dieselbe Werteliste.

## 5. Werteliste und Wertetabelle

Eine Werteliste ist eine Folge von Einträgen:

```
[valueId:2][type:2][len:1][value:len]
```

`len` kann 0 (kein Wert) bis 255 (Texte) sein.

Was ein `valueId` bedeutet, ergibt sich aus der Wertetabelle von `get-drivers-json`:

- `valueIds`: Name → Zahl (z. B. `AIR_HEATER_TEMPERATURE` → 67)
- `config`: Treiber → Name → Typschlüssel
- `typesConfigs`: Typschlüssel → `dividend`, `categories`, `offState`, …

Der Typschlüssel enthält die Art des Werts:

| Art           | Dekodierung                                                  |
| ------------- | ------------------------------------------------------------ |
| `INTEGER`     | vorzeichenbehaftet, Big-Endian; `offState` und 0 → kein Wert |
| `FLOAT`       | vorzeichenbehaftet, Big-Endian ÷ `dividend`                  |
| `CATEGORICAL` | `categories[first byte]`                                     |
| `STRING`      | UTF-8, abschließende Nullen entfernt                         |

Beispiel: `AIR_HEATER_TEMPERATURE` (67 = `0x0043`) hat den Divisor 2, daher bedeutet der Rohwert `0x0A` 5 °C. Das Schreiben von 5 °C ist `0x07` mit Payload `00 43 0A`.

## 5a. Kodierung eines Werts zum Schreiben

Die Wertetabelle markiert schreibbare Werte (`writable: true` in `typesConfigs`). Die Wertbytes nach `[valueId:2]` hängen von der Art ab:

| Art           | Bytes                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| `CATEGORICAL` | 1 Byte: Position in `categories` (`off`=0, `on`=1, …)                                                      |
| `INTEGER`     | vorzeichenbehaftet, Big-Endian, `bytes` lang (Standard 2); mit `offState` ist „off“ ein einzelnes Byte `0` |
| `FLOAT`       | Wert × `dividend`, vorzeichenbehaftet, Big-Endian, `bytes` lang (Standard 2)                               |
| `STRING`      | `[length:1][UTF-8]`                                                                                        |

`range` und `step` in der Wertetabelle geben die erlaubten Werte an. Typen mit `hasState: false` sind Aktionen (`start`, `press`, `save`/`restore`): Das Schreiben der Position löst die Aktion aus, es gibt keinen Zustand, der zurückgelesen werden kann.

Beispiele: Heizung ein `00 40 01`, Heizungssollwert 17,5 °C `00 43 23` (Dividende 2), Lichtgruppe 1 auf 42 % `00 5b 2a`.

## 6. Ältere Push-Frame-Ansicht (vor 2.0.0)

Bevor die Wertetabelle bekannt war, dekodierte der Adapter Push-Nachrichten anhand ihrer ersten Bytes („äußere ID“, z. B. `43804701` = Heizungssollwert). Die äußere ID ist ein Eintrag der Werteliste, der aus dem niederwertigen Byte von `valueId` gelesen wird. Versionen vor 2.0.0 legten aus dieser Ansicht die Datenpunkte `named.*` und `frames.*` an. 2.0.0 entfernte diese, alles liegt nun unter `values.*`. Werte, die nicht in der Wertetabelle enthalten sind, werden roh unter `tlv.<id>` gespeichert.