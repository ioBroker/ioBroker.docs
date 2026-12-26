---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/adaptersecurity.md
title: Функции безопасности для разработчиков адаптеров
hash: RFJWMYv2kQGbysyYfINBJCinBGj8ZWx/k7S6nGvv9d8=
---
# Функции безопасности для разработчиков адаптеров

## Предотвращение доступа к конфиденциальным данным со стороны других адаптеров

Если вам необходимо хранить пароль пользователя или токен, предоставляющий пользователям доступ к вашей услуге, в интересах пользователя может быть предотвратить доступ к этой информации со стороны сторонних адаптеров.
Для этого можно добавить поле `protectedNative` в файл `io-package.json`. Это поле должно содержать массив всех атрибутов, хранящихся в атрибуте `native` адаптера, который будет защищен.

Обратите внимание, что адаптеры `admin`, `cloud` и `iot` всегда будут иметь доступ к защищенным атрибутам. Адаптеру `admin` этот доступ необходим для того, чтобы пользователи могли читать атрибуты на собственной странице конфигурации адаптера и вручную редактировать защищенные поля в `system.adapter.<namespace>.<instance>`.

**Пример**:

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

## Автоматическое шифрование и расшифровка конфиденциальных данных

Если вам необходимо хранить пароль пользователя или токен, предоставляющий пользователям доступ к предоставляемой вами услуге, в интересах пользователя может быть не хранить эту конфиденциальную информацию в открытом виде.
Для этого вы можете добавить поле `encryptedNative` в файл `io-package.json`. Это поле должно содержать массив всех атрибутов, хранящихся в атрибуте `native` адаптера, которые будут храниться в зашифрованном виде и автоматически расшифровываться во время работы адаптера.

Всякий раз, когда используемый в данный момент алгоритм шифрования становится небезопасным, он будет изменен в js-контроллере.

**Используемый в настоящее время алгоритм шифрования**

- js-controller >= 3.0: `default`
- js-controller >= 3.2: `aes-192-cbc`

Обратите внимание, что для работы этой функции требуется как минимум js-controller версии 3.0.0.

**Пример**:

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

Оставьте значение по умолчанию для каждого атрибута в `encryptedNative` пустым. Новый экземпляр берет `native` из `io-package.json` как есть, в незашифрованном виде, и адаптер все равно расшифровывает атрибут при запуске: значение, которое не зашифровано, читается как старый формат, и тогда `this.config.password` содержит мусор, без какой-либо ошибки.

<a id="encryptednative-existing-values"></a>

### Добавление атрибута в `encryptedNative` в новой версии

Добавление атрибута в `encryptedNative` не шифрует уже сохраненные значения. При обновлении js-controller копирует новый список в существующие экземпляры и добавляет только те атрибуты `native`, которых там нет. Адаптер затем расшифровывает сохраненный открытый текст при запуске и получает мусор, пока пользователь не введет пароль заново.

Поэтому адаптер должен один раз мигрировать значение, прежде чем его использовать: прочитать свой собственный объект экземпляра и, если сохраненное значение не пустое и не начинается с `$/aes-192-cbc:`, передать его в `updateConfig()`. `updateConfig()` шифрует все атрибуты `encryptedNative` и перезапускает экземпляр.

- `updateConfig()` шифрует только начиная с js-controller 5.0.12. Более старые версии записывают значения обратно в незашифрованном виде, поэтому требуйте `js-controller >= 5.0.12` в `common.dependencies`.
- Передайте все атрибуты `encryptedNative`, которые еще находятся в открытом тексте, в этом одном вызове. `updateConfig()` расшифровывает сохраненные значения перед их слиянием, поэтому значение в открытом тексте, которое не было передано, будет сохранено как зашифрованный мусор.
- Если системный секрет (`native.secret` из `system.config`) не состоит из 48 шестнадцатеричных цифр, `encrypt()` тоже записывает старый формат без префикса. В этом случае миграцию пропустите, иначе экземпляр будет перезапускаться снова и снова.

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

Больше подводных камней и способы проверки миграции: [статья в базе знаний](https://github.com/ioBroker/ai-knowledge/blob/main/knowledge/dev/adding-encryptednative-to-a-released-adapter-turns-stored-pl.md).

## Ручное шифрование и расшифровка конфиденциальных данных

Мы также предоставляем методы-адаптеры для ручного шифрования данных в вашем коде.
Для этого вы можете использовать методы `adapter.encrypt` и `adapter.decrypt`. Ключ, используемый для шифрования и дешифрования, — это уникальный системный секрет установки пользователя. Если вы хотите использовать свой собственный ключ, передайте его в качестве **первого** аргумента, а значение — в качестве второго: `encrypt(key, value)` / `decrypt(key, value)`. Ключ представляет собой 192-битный (24-байтовый) ключ, заданный в виде шестнадцатеричной строки.

**Пример**:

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