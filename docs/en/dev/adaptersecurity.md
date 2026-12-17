# Security related features for Adapter developers

## Prevent access from other adapters to sensitive data
If you need to store a user password or a token that gives users access to the service you provide, it may be in the user's interest, that foreign adapters cannot access this information.
To do so, you can add a field `protectedNative` to your `io-package.json` file. This field has to contain an array of all attributes which are stored in the `native` attribute of the adapter, 
which will be protected.

Note, that the adapters `admin`, `cloud` and `iot` will always have access to protected attributes. `admin` needs this access to give users the ability to read attribute in adapters own configuration page and edit protected fields in 
`system.adapter.<namespace>.<instance>` manually.

__Example__:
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

## Automatically encrypt and decrypt sensitive data
If you need to store a user password or a token that gives users access to the service you provide, it may be in the user's interest, that this sensitive information is not stored in cleartext.
To do so, you can add a field `encryptedNative` to your `io-package.json` file. This field has to contain an array of all attributes which are stored in the `native` attribute of the adapter, 
which will be stored encrypted and automatically be decrypted at adapter runtime.

Whenever the currently used encryption algorithm gets unsafe, it will be changed in the js-controller.

__Currently used encryption algorithm__
- js-controller >= 3.0: `default`
- js-controller >= 3.2: `aes-192-cbc`

Note, that this feature requires at least js-controller 3.0.0.

__Example__:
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

Leave the default of every attribute in `encryptedNative` empty. A new instance takes `native` from `io-package.json` as it is, unencrypted, and the adapter decrypts the attribute on start anyway: a value that is not encrypted is read as the old format, and `this.config.password` then contains garbage, without any error.

<a id="encryptednative-existing-values"></a>
### Adding an attribute to `encryptedNative` in a new version
Adding an attribute to `encryptedNative` does not encrypt the values that are already stored. On upgrade, js-controller copies the new list into the existing instances and only adds the attributes of `native` that are missing there. The adapter then decrypts the stored plain text on start and gets garbage, until the user enters the password again.

So the adapter has to migrate the value once, before it uses it: read its own instance object, and if the stored value is not empty and does not start with `$/aes-192-cbc:`, pass it to `updateConfig()`. `updateConfig()` encrypts all attributes of `encryptedNative` and restarts the instance.

- `updateConfig()` encrypts only since js-controller 5.0.12. Older versions write the values back unencrypted, so require `js-controller >= 5.0.12` in `common.dependencies`.
- Pass every attribute of `encryptedNative` that is still plain text in this one call. `updateConfig()` decrypts the stored values before it merges them, so a plain-text value that is not passed is stored as encrypted garbage.
- If the system secret (`native.secret` of `system.config`) is not 48 hex digits, `encrypt()` writes the old format without the prefix, too. Skip the migration then, otherwise the instance restarts again and again.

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

More pitfalls and how to test the migration: [knowledge entry](https://github.com/ioBroker/ai-knowledge/blob/main/knowledge/dev/adding-encryptednative-to-a-released-adapter-turns-stored-pl.md).

## Manually encrypt and decrypt sensitive data
We also provide adapter methods to encrypt data manually inside your code.
For this you can use the `adapter.encrypt` and `adapter.decrypt` methods. The key used for encryption and decryption is the 
systemwide unique secret of the users installation. If you want to use your own key instead, pass it as the **first** argument and the value as the second one:
`encrypt(key, value)` / `decrypt(key, value)`. The key is a 192 bit (24 byte) key, given as a hex string.

__Example__:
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
