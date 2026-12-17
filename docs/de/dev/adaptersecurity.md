---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adaptersecurity.md
title: Sicherheitsrelevante Funktionen für Adapterentwickler
lastChanged: "17.12.2026"
---
# Sicherheitsrelevante Funktionen für Adapterentwickler
## Verhindern Sie den Zugriff anderer Adapter auf sensible Daten
Wenn Sie ein Benutzerpasswort oder ein Token speichern müssen, das Benutzern Zugriff auf Ihren Dienst gewährt, kann es im Interesse der Benutzer liegen, dass externe Adapter nicht auf diese Informationen zugreifen können.
Zu diesem Zweck können Sie in Ihrer `io-package.json` ein Feld `protectedNative` anlegen. Es enthält ein Array aller Attribute aus `native`, die geschützt werden sollen.

Beachten Sie, dass die Adapter `admin`, `cloud` und `iot` stets Zugriff auf geschützte Attribute haben. `admin` benötigt diesen Zugriff, um Benutzern das Lesen von Attributen auf der Konfigurationsseite des jeweiligen Adapters und das manuelle Bearbeiten geschützter Felder in `system.adapter.<namespace>.<instance>` zu ermöglichen.

__Beispiel__:

```json
...
"protectedNative": [
    "password"
],
"native": {
  "password": "topSecret"
}
...
```

## Automatische Ver- und Entschlüsselung sensibler Daten
Wenn Sie ein Benutzerpasswort oder ein Token speichern müssen, das Benutzern Zugriff auf Ihren Dienst gewährt, ist es möglicherweise im Interesse des Benutzers, dass diese sensiblen Informationen nicht im Klartext gespeichert werden.
Zu diesem Zweck können Sie Ihrer Datei `io-package.json` ein Feld `encryptedNative` hinzufügen. Dieses Feld muss ein Array aller Attribute enthalten, die im Attribut `native` des Adapters gespeichert sind. Diese Daten werden verschlüsselt gespeichert und zur Laufzeit des Adapters automatisch entschlüsselt.

Sobald der aktuell verwendete Verschlüsselungsalgorithmus unsicher wird, wird er im js-Controller geändert.

__Aktuell verwendeter Verschlüsselungsalgorithmus__

- js-controller >= 3.0: `default`
- js-controller >= 3.2: `aes-192-cbc`

Beachten Sie, dass diese Funktion mindestens js-controller 3.0.0 erfordert.

__Beispiel__:

```json
...
"encryptedNative": [
    "password"
],
"native": {
  "password": ""
}
...
```

Lassen Sie die Voreinstellung jedes Attributs aus `encryptedNative` leer. Eine neue Instanz übernimmt `native` unverändert, also unverschlüsselt, aus der `io-package.json`, und der Adapter entschlüsselt das Attribut beim Start trotzdem: Ein nicht verschlüsselter Wert wird als altes Format gelesen, und in `this.config.password` steht dann ohne Fehlermeldung Datenmüll.

<a id="encryptednative-existing-values"></a>
### Ein Attribut in einer neuen Version zu `encryptedNative` hinzufügen
Kommt ein Attribut in einer neuen Version zu `encryptedNative` hinzu, werden die bereits gespeicherten Werte nicht verschlüsselt. Beim Update übernimmt der js-controller die neue Liste in die vorhandenen Instanzen und ergänzt in `native` nur die Attribute, die dort fehlen. Der Adapter entschlüsselt dann beim Start den gespeicherten Klartext und erhält Datenmüll, bis der Benutzer das Passwort neu eingibt.

Der Adapter muss den Wert deshalb einmal umstellen, bevor er ihn verwendet: sein eigenes Instanzobjekt lesen und den gespeicherten Wert, wenn er nicht leer ist und nicht mit `$/aes-192-cbc:` beginnt, an `updateConfig()` übergeben. `updateConfig()` verschlüsselt alle Attribute aus `encryptedNative` und startet die Instanz neu.

- `updateConfig()` verschlüsselt erst ab js-controller 5.0.12. Ältere Versionen schreiben die Werte unverschlüsselt zurück, deshalb `js-controller >= 5.0.12` in `common.dependencies` verlangen.
- Alle Attribute aus `encryptedNative`, die noch im Klartext vorliegen, in diesem einen Aufruf übergeben. `updateConfig()` entschlüsselt die gespeicherten Werte vor dem Zusammenführen, ein nicht übergebener Klartext wird also als verschlüsselter Datenmüll gespeichert.
- Ist das Systemgeheimnis (`native.secret` in `system.config`) keine 48-stellige Hexadezimalzahl, schreibt auch `encrypt()` das alte Format ohne Präfix. Dann die Umstellung auslassen, sonst startet die Instanz immer wieder neu.

```javascript
// at the beginning of onReady(), before the password is used
const instance = await this.getForeignObjectAsync(`system.adapter.${this.namespace}`);
const stored = instance?.native?.password;
if (typeof stored === 'string' && stored && !stored.startsWith('$/aes-192-cbc:')) {
    const systemConfig = await this.getForeignObjectAsync('system.config');
    if (/^[0-9a-f]{48}$/.test(systemConfig?.native?.secret || '')) {
        this.config.password = stored;
        // encrypts all attributes of encryptedNative, then the instance restarts
        await this.updateConfig({ password: stored });
    }
}
```

Weitere Fallstricke und wie man die Umstellung testet: [Eintrag in der Wissensbasis](https://github.com/ioBroker/ai-knowledge/blob/main/knowledge/dev/adding-encryptednative-to-a-released-adapter-turns-stored-pl.md) (englisch).

## Sensible Daten manuell verschlüsseln und entschlüsseln
Wir stellen außerdem Adaptermethoden zur Verfügung, mit denen Sie Daten manuell in Ihrem Code verschlüsseln können.
Verwenden Sie dazu die Methoden `adapter.encrypt` und `adapter.decrypt`. Der Schlüssel für die Ver- und Entschlüsselung ist das systemweite, eindeutige Geheimnis der Benutzerinstallation. Wenn Sie stattdessen Ihren eigenen Schlüssel verwenden möchten, übergeben Sie diesen als **erstes** Argument und den Wert als zweites: `encrypt(key, value)` / `decrypt(key, value)`. Der Schlüssel ist ein 192-Bit-Schlüssel (24 Byte) und wird als Hexadezimalzeichenkette angegeben.

__Beispiel__:

```javascript
// encrypt data using users unique secret
const encryptedContent = adapter.encrypt('super secret message');

const decryptedContent = adapter.decrypt(encryptedContent);
// decryptedContent === 'super secret message'

// Or use your own 192 bit (24 byte) key, given as a hex string
const crypto = require('crypto');
const key = crypto.randomBytes(24).toString('hex');
const encryptedWithOwnKey = adapter.encrypt(key, 'super secret message');
const decryptedWithOwnKey = adapter.decrypt(key, encryptedWithOwnKey);
// decryptedWithOwnKey === 'super secret message'
```