---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md
title: Neuaufbau der Authentifizierung für Home.ID / OneID
hash: G9SgoCKvhqG3zCR3r9fYrUSlr7s3x04vsKbB6M8vgHI=
---
# Home.ID / OneID Authentifizierungsrekonstruktion

Statische Spezifikation für die im [Inventar](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) erfasste APK HomeCare 3.19.0 (112), geprüft am 2026-10-26. Sie ergänzt [DA-Cloud-Verbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md). Die folgende Rekonstruktion ist statischer Nachweis. Spätere, autorisierte Laufzeitprüfungen haben Kontoanmeldung, Token-Austausch, Geräteerkennung und schreibgeschützten MQTT-Status abgeschlossen; siehe [Cloud-Einrichtung und Grenzen der Verifizierung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Es wurde kein Gerätebefehl gesendet. Klassen- und Methodennamen unten sind artefaktspezifische Nachweise, keine stabilen SDK-APIs.

## Umgebung und öffentliche Client-Konfiguration

Nachweis: `classes2.dex`, `uz0.<init>`, dessen `wh1`-Implementierung und `uz0.getClientId`; `classes2.dex`, `tj0`.

Nur ein exakter Wert für die Konto-Umgebung `Production` wählt Production; andere Werte wählen Acceptance. Dieser Kontoschalter ist vom DA-Plattform-Schalter Testing/Staging/Production getrennt.

| Wert                        | Production                                                           | Acceptance                                                           |
| --------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Öffentliche OAuth-Client-ID | `-XsK7O6iEkLml77yDGDUi0ku`                                           | `CmNYj6q1wBk-IEX38KRRkVVl`                                           |
| OIDC-Basis                  | `https://cdc.accounts.home.id/oidc/op/v1.0/4_JGZWlP8eQHpEqkvQElolbA` | `https://cdc.accounts.home.id/oidc/op/v1.0/4_iX8FG_ECkagDbamClfS7Fg` |
| Auth-UI-Basis               | `https://www.accounts.home.id/authui`                                | `https://acc.accounts.home.id/authui`                                |

Diese Client-IDs sind feste Anwendungskennungen, die aus der verteilten APK dekodiert wurden, und keine persönlichen Zugangsdaten. Von den geprüften Autorisierungs-, Code- und Refresh-Buildern wird kein OAuth-Client-Secret bereitgestellt. Daraus folgt nicht, dass der Server die Registrierung einer weiteren Redirect-URI oder die Verwendung dieses Clients in einem Adapter erlaubt.

| Verfahren        | Endpunkt                                         |
| ---------------- | ------------------------------------------------ |
| `uz0.h`          | OIDC-Basis + `/authorize`                        |
| `uz0.f`, `uz0.c` | OIDC-Basis + `/oauth/token`                      |
| `uz0.a`          | OIDC-Basis + `/userinfo`                         |
| `uz0.d`          | Auth-UI-Basis + `/client/account`                |
| `uz0.e`          | Auth-UI-Basis + `/api/autologin`                 |
| `uz0.i`          | Auth-UI-Basis + `/api/Account/self`              |
| `uz0.l`          | Auth-UI-Basis + `/api/Account/self/ConsentGrant` |
| `uz0.m`          | Auth-UI-Basis + `/api/Consent`                   |

`uz0.j/k` liefern beide `com.philips.air://loginredirect` zurück. Der externe URI-Handler `OneIdAuth.a` prüft zunächst das Schema `com.philips.air`, danach den Host `loginredirect` oder `accounteditredirect`. Letzterer schließt die Kontobearbeitung ab. Dieselbe `j/k`-Callback-Konfiguration macht den älteren WebView-Pfad `OneIdAuth.J` vor einer Wiederverwendung einer separaten Prüfung wert: Seine `j`-Prüfung kommt vor seiner `k`-Prüfung. Ein Android-Callback ist kein funktionierender ioBroker-Callback.

## Reproduktion der dekodierten Client-Kennungen

`tj0.b(s,n)` dekodiert `s` per Base64, wandelt das Ergebnis in einen String bzw. in Zeichen um, addiert `n` zu jedem UTF-16-Zeichen modulo 65536 und gibt das Ergebnis zurück. Der Konstruktor erhält `(encodedKey, encodedIV, shift)`: Der Schlüssel ist `Base64Decode(b(encodedKey,-shift))`; die IV entspricht den Bytes von `b(encodedIV,+shift)`. `tj0.h` dekodiert sein Argument per Base64 und entschlüsselt mit `AES/GCM/NoPadding`, einem 128-Bit-Tag, diesem Schlüssel und dieser IV, ohne angegebene AAD. Der GCM-Chiffretext hat sein 16-Byte-Tag angehängt. Diese ASCII-Zwischenergebnisse machen die standardmäßigen Zeichensatzkonvertierungen der App für diese Konstanten eindeutig.

`tj0.f` erstellt den äußeren Decoder mit Shift 35. `tj0.d` dekodiert zuerst seine Konstruktorargumente mit `f` und erstellt dann einen zweiten Decoder mit Shift 51. Das resultierende feste Decoder-Material lautet:

| Decoder | AES-Schlüssel (hex)                                                | IV / Nonce (ASCII, 16 Byte) |
| ------- | ------------------------------------------------------------------ | --------------------------- |
| `f`     | `3e14544db37ec42a5df11ce1295d0de313803a9b18a2c8368f26c42f05f66336` | `X&BY5bEYgvUcxfh=`          |
| `d`     | `5aac93ab1bfdf14a545a4f078e527bb1265b76f7172b777f72f48b2bbcac753d` | `AdZY#K7GQ3bPbF9=`          |

Die `uz0.getClientId`-Chiffretexte, die Decoder `d` verwenden, lauten:

```text
Production: CbImEfRB4oD93x55+5rcD3eTMCGUQZY3guW2tGlqfRLE/y8GSiHFcg==
Acceptance: Z4cbA6k4pdjP9jk53uizRQufJiaWJ6suc8XJWOBN4thlkAPw5xseiw==
```

Eine Offline-Reproduktion besteht aus `Base64Decode(ciphertext)`, gefolgt von AES-256-GCM-Entschlüsselung mit der Zeile `d`. Beide Tag-Prüfungen waren erfolgreich und ergaben die oben genannten IDs. Ein synthetischer Klartext-Rundlauf hat die Decoder-Mechanik bestätigt. Diese Schlüssel entpacken verteilte Konstanten; sie sind keine Konto-Tokens, MQTT-Signaturen oder ein OAuth-Client-Secret. Feste GCM-Nonces sind eine beobachtete Verschleierung der App und dürfen nicht als allgemeines Design für die Speicherung von Zugangsdaten übernommen werden.

## Zusätzliche gemeinsam genutzte APK-Decoder

Derselbe `tj0`-Konstruktor und dieselbe GCM-Mechanik legen außerdem diese festen gemeinsam genutzten Konstanten offen. `tj0.c` erstellt verzögert das Feld `tj0.g` mit Shift 88; `tj0.e` erstellt das Feld `tj0.f` mit Shift 53. Beide entpacken zunächst ihre Konstruktorargumente mit dem oben genannten äußeren Decoder `tj0.f(String)`. Verwechseln Sie nicht die überladenen Methodennamen mit den statischen Instanzfeldnamen.

| Einstiegspunkt / Verwendung                                                                  | AES-Schlüssel (hex)                                                | Schlüssellänge    | IV / Nonce (ASCII) | IV-Länge |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------- | ------------------ | -------- |
| `tj0.c` / `tj0.j`, Instanz `g`, Lesen/Schreiben der Spalte der App-Datenbank                 | `40dbb62c479c8759faddf98e0ea5ba6dab7671610e02f928`                 | 24 Byte (AES-192) | `MR6obSnB8mSFthr=` | 16 Byte  |
| `tj0.e`, Instanz `f`, gemeinsame Konfiguration einschließlich Gaoda-bezogener App-Konstanten | `613a1bc8d70d2f0c3766c82d90134197529ec40f9dba37971ab7bb953e8d8e02` | 32 Byte (AES-256) | `e7CwUERuKJb6w&jg` | 16 Byte  |

Die zuvor genannten `f` und `d`-Decoder-Schlüssel sind jeweils 32 Byte (AES-256) lang, mit 16-Byte-IVs. Jeder GCM-Pfad hier verwendet ein 16-Byte-Authentifizierungs-Tag, das an den Ciphertext angehängt wird, und keine übergebenen AAD. `tj0.i` ist ein separater AES/CBC/PKCS5Padding-Reader, der Schlüssel und IV der Instanz `g` verwendet; `tj0.c` selbst ruft den GCM-Reader `h` auf. Das Vorhandensein dieser Kompatibilitätsmethode ändert nichts am nachgewiesenen Schreib-/Cursor-Lesepfad `sb0`, der unten beschrieben wird.

Reproduzierbare synthetische Testfixtures, Klartext in UTF-8 `synthetic-storage-fixture`, unter Verwendung des oben genannten exakten, festen Materials (Ciphertext + GCM-Tag, Standard-Base64):

```text
g / AES-192-GCM: vf1wkQPqqO06eQA7WqQCHrpERetGcMvQFffsfPOmBEheH/0qIptRHUw=
f / AES-256-GCM: CkwR6PvYH4YvKTWwCXHLVunwIDCXRRXdd6RJj9VZiRs3XBHudaJnoio=
```

Offline-Prüfungen rekonstruierten beide Schlüssel aus den ursprünglichen umschlossenen Literalen, bestätigten die exakten Byte-Längen von Schlüssel und IV, reproduzierten diese authentifizierten Ciphertexte, entschlüsselten sie zurück in den synthetischen Klartext und wiesen eine Änderung eines einzelnen Bits im Tag ab. Es wurde weder eine private Datenbank noch ein persönliches Token geöffnet. Dabei handelt es sich um eingebettete Verschleierungs- bzw. Speicherkonstanten, nicht um einen Nachweis für einen gerätesitzungsbezogenen Schlüssel oder hardwaregestützten Speicher. Ihr festes Nonce-Schema darf nicht für die Speicherung neuer Zugangsdaten wiederverwendet werden.

## Interaktive Autorisierung und PKCE

Nachweis: `classes.dex`, `OneIdAuth.r/s/u`, `cn.c/d/e/f`, `OneIdAuth.a/b`, `OneIdAuth.z`, `OneIdAuth$g.a`.

1. `r` (WebView) oder `s` (externer Browser/Custom Tab) erzeugt mit `cn.d` einen neuen Verifier, speichert ihn im Instanzfeld `OneIdAuth.d` und ruft anschließend `u` auf. Der untersuchte Speicher liegt im Arbeitsspeicher. Ob ein laufender Verifier einen Prozessabbruch überdauert, wurde nicht nachgewiesen.
2. `cn.d/e` verwendet 64 SecureRandom-Bytes. Die Android-Base64-Flags 11 bedeuten URL-sicher, ohne Padding und ohne Zeilenumbruch. Die Länge des Verifiers beträgt 86 ASCII-Zeichen.
3. `cn.c` bildet den Hash der ISO-8859-1-Bytes des Verifiers mit SHA-256 und wendet dieselbe Kodierung an. `cn.f` gibt `S256` zurück, wenn SHA-256 verfügbar ist, andernfalls `plain`. Der einfache Fallback ist ein Verhalten der App und keine Empfehlung.
4. `u` erstellt den folgenden Browser-GET-Aufruf. `D` bildet `ui_locales` aus dem aktuellen Gebietsschema als `language-country` (zum Beispiel `de-DE`).

```text
<oidc>/authorize?client_id=<client ID>
  &code_challenge=<base64url(SHA256(verifier))>
  &code_challenge_method=S256
  &response_type=code
  &redirect_uri=com.philips.air://loginredirect
  &ui_locales=<language-country>
  &scope=<space-separated scopes, URL-encoded>
```

Die Scopes lauten in der Reihenfolge der App:

```text
openid email profile address offline_access DI.Account.read DI.Account.write
DI.AccountProfile.read DI.AccountProfile.write DI.AccountGeneralConsent.read
DI.AccountGeneralConsent.write DI.GeneralConsent.read subscriptions
profile_extended consents DI.AccountSubscription.read DI.AccountSubscription.write
```

`u` enthält weder `state` noch `nonce` als Parameter, und `b` liest nur `code` und `reason`. In diesen Methoden wurde keine State-/Nonce-Prüfung festgestellt. Dies ist eine beobachtete Einschränkung des untersuchten Ablaufs. Ein neuer Callback muss die erwartete Weiterleitung validieren und den Autorisierungsversuch zuordnen. Ob der Server eine solche Clientänderung akzeptiert, ist nicht getestet.

`b` leitet einen nicht leeren Code an den Autorisierungs-Callback weiter, sofern `reason` nicht `LOGOUT` ist (Groß-/Kleinschreibung wird nicht beachtet). Fehlender oder leerer Code bzw. ein Logout ruft den Abschluss-Callback auf. `W` startet `OneIdAuth$g`, das den folgenden Form-POST unter Verwendung von `z` und `Q` sendet:

```http
POST <oidc>/oauth/token
Content-Type: application/x-www-form-urlencoded

client_id=<client ID>&code=<authorization code>&grant_type=authorization_code&redirect_uri=com.philips.air://loginredirect&code_verifier=<original verifier>
```

Die App verknüpft Code, Redirect und Verifier direkt in `z`; sie ruft URLEncoder für keinen dieser Werte auf. Eine Implementierung sollte einen echten Form-Encoder verwenden, damit Sonderzeichen keine Felder verändern können. Durch diesen Code-Austausch-Task wird kein Basic- oder Client-Secret-Header hinzugefügt.

Synthetisches, deterministisches PKCE-Testfixture (Bytes 0..63, niemals als echter Verifier verwenden):

```text
verifier: AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIjJCUmJygpKissLS4vMDEyMzQ1Njc4OTo7PD0-Pw
challenge: wsNdZaf3VpLTsEDmR5gPk2C6xYVWxKb0xcaG3O6kX10
```

## Token-Antwort, Profil und Ablauf

Nachweis: `PHAccount.<init>(String)`, `PHAccount.a`, `OneIdAuth.G`, `OneIdAuth$g.a`, `OneIdAuth$e.a`, `com.philips.ph.homecare.bean.c.p/q/l`.

| JSON-Element    | PHAccount-Feld          | Bedeutung                                                                  |
| --------------- | ----------------------- | -------------------------------------------------------------------------- |
| `token_type`    | `b`                     | Geparster String; Bearer-Header sind separat fest codiert                  |
| `access_token`  | `d`                     | Account-Zugriffstoken                                                      |
| `refresh_token` | `c`                     | Account-Refresh-Token                                                      |
| `id_token`      | `e`                     | Identitätstoken, das an die DA-Abfrage föderierter Benutzer übergeben wird |
| `expires_in`    | `j` nach der Umwandlung | Absoluter Ablauf `nowMillis + expires_in * 1000`                           |

Zeichenketten verwenden `optString`; der Ablauf verwendet `optLong`. Daher können fehlende Member zu leeren Strings bzw. einer Dauer von null werden, statt einen Parse-Fehler auszulösen. Fehlerhaftes JSON löst eine Exception aus, die vom Task abgefangen wird. Dieser Konstruktor führt keine Validierung von JWT-Signatur, Aussteller, Zielgruppe oder `exp` durch. Aus dem erfolgreichen Parsen dürfen daher keine verifizierten ID-Token-Claims abgeleitet werden.

`PHAccount.a()` gibt true zurück, wenn `expiry-now <= 60000` Millisekunden verbleiben, einschließlich bereits abgelaufener Token. Der DA-Token-Abruf prüft diese 60-Sekunden-Reserve bei der Verwendung. In diesem Pfad wurde kein periodischer Refresh-Timer gefunden. Die separate `l()` der gespeicherten App-Bean prüft `expiry <= now` ohne diese Reserve. Es handelt sich um unterschiedliche Prädikate, die nicht verwechselt werden dürfen.

`OneIdAuth.G` ruft `/userinfo` mit `Authorization: Bearer <access_token>` ab. Es füllt name (`i`), picture (`h`) und email (`f`) aus und greift, wenn der Name leer ist, zuerst auf given/family name und danach auf den lokalen Teil der E-Mail-Adresse zurück. Die Initialisierung (`OneIdAuth$g.a`) ruft diesen Helper auf und sendet anschließend einen GET an Auth UI `/api/Account/self` mit dem Bearer-Access-Token. Dabei wird ein JSON-String `uid` als Account-Feld `a` erwartet. Eine fehlende Antwort, ein fehlendes Pflichtfeld uid oder eine Exception führt zur Rückgabe von null. Der nullable Rückgabewert des Helpers wird vom initialen Task ignoriert. Ein Fehlschlag der Profilanreicherung ist daher allein nicht zwingend fatal, sofern die anschließende Account-Self-Anfrage erfolgreich ist.

## Refresh und Persistenz

Belege: `OneIdAuth.U/y/L`, `OneIdAuth$e.a/b`, `dm1$a$a/$b`, deren `$a`-Callbacks, `sb0.i0/y0/J0`, App-Account-Bean `c.<init>(Cursor)/p/q`.

Der Refresh-POST verwendet denselben Token-Endpunkt und denselben Formular-Content-Type:

```text
client_id=<client ID>&grant_type=refresh_token&refresh_token=<URL-encoded refresh token>&access_token=<URL-encoded access token>
```

Beide Token werden mithilfe von `URLEncoder.encode(token,"utf-8")` durch `y` kodiert. Das Feld access-token ist ausdrücklich Teil des Refresh-Formulars dieser App. Lassen Sie es nicht nur deshalb weg, weil ein allgemeines OAuth-Beispiel dies nicht vorsieht. `U` ist synchronisiert, fügt einen Callback hinzu, falls keiner vorhanden ist, und startet nur dann einen AsyncTask, wenn keine unvollendete, nicht abgebrochene Refresh-Aufgabe existiert. Die abgeschlossene Aufgabe ruft die eingereihten Callbacks in umgekehrter Listenreihenfolge mit dem resultierenden Account oder null auf und leert danach die Liste.

`OneIdAuth$e.a` parst einen neuen PHAccount, ruft die Profilanreicherung auf und gibt ihn zurück. Der Rückgabewert des Profil-Helpers wird ebenfalls ignoriert. Fehlen Refresh- oder ID-Token in der Antwort, werden die alten Werte nicht übernommen. Die DA-Callbacks stellen die bisherige Account-UID im Ergebnis wieder her, aktualisieren die App-Bean mithilfe von `p`, speichern mit `sb0.y0` und geben anschließend das angeforderte Access- bzw. ID-Token aus. Alle zurückgegebenen Token-Felder ersetzen zusammen mit dem Ablaufdatum die bisherigen Werte. Leere, nicht mitgelieferte Felder können daher in der beobachteten Implementierung bereits gesetzte Felder überschreiben. Ob der Provider stets alle Felder liefert, ist unbekannt.

Die SQLite-Tabelle `t_user` enthält `user_id`, `email`, `access_token`, `id_token`, `refresh_token`, `expires`, `account_platform`, Profilfelder und den Anmeldezeitpunkt. `sb0.i0` löscht transaktional frühere `V`/`P`-Plattformzeilen und fügt einen neuen `V`-Account ein. `y0` aktualisiert Token und Ablaufdatum transaktional anhand der UID und ergänzt den Nickname nur, wenn er nicht leer ist. `J0` aktualisiert E-Mail, Name und Avatar separat. UID, E-Mail und Token werden beim Schreiben durch `tj0.j` und beim Lesen im Cursor durch `tj0.c` geleitet. Dabei wird die gemeinsame AES-GCM-Instanz `tj0.g` verwendet, nicht der OAuth-Decoder `d`. Damit ist belegt, dass auf App-Ebene verschlüsselte Spalten mit im APK mitgelieferten Decoder-Materialien verwendet werden. Ein hardwaregestützter sicherer Speicher ist damit nicht belegt. Eine private Datenbank wurde nicht untersucht.

## Verdrahtung der DA-Authentifizierung und Grenze der Wiederherstellung

`dm1.h` übergibt den konkreten Provider `dm1$a` über `mj1$b` an `mj1`. `mj1.C` ruft `IoTConnect.setAuthenticationProvider` auf, bevor `authenticationService.federatedUserId()` abgefragt wird. Der Provider implementiert `getAccessToken` und `getIdToken` über getrennte Rx-Single-Unterklassen.

Jeder liest den aktuellen App-Account `App.t().q()`. Fehlt der Account oder ist das Testflag `UDIFakeEmpty` der App gesetzt, führt dies zu `Failed to get Token`. `dm1$a.e` sendet ein Authentifizierungsereignis per Broadcast und meldet eine RuntimeException. Andernfalls wird das gespeicherte Token zurückgegeben, wenn das Flag für erzwungenes Refresh auf false steht und mehr als 60 Sekunden verbleiben. Bei erzwungenem Refresh oder kurz vor Ablauf setzt er dieses Flag zurück und ruft `OneIdAuth.U` auf. Null-Ergebnisse des Refreshs folgen demselben Fehler- und Broadcast-Pfad. Erfolgreiche Callbacks stellen die UID wieder her und speichern den neuen Token-Satz wie oben beschrieben. `mj1$b.a(boolean)` erlaubt es der übergeordneten Schicht, den Provider zum Refresh zu markieren.

Das DA-SDK definiert zusätzlich `ClientAuthenticationFailureHandler`. `ClientAuthenticationInterceptor.a` signiert die initiale REST-Anfrage mit dem Access-Token. Bei 401 und einem konfigurierten Failure-Handler sperrt es einen Mutex, liest das Provider-Token erneut, vergleicht es mit dem fehlgeschlagenen Token, löscht die zwischengespeicherte MQTT-Signatur und ruft `refreshAccessToken` nur auf, wenn das Token unverändert ist. Es schließt den ursprünglichen Response-Body und wiederholt die ursprüngliche Anfrage einmal mit dem ausgewählten Token. Diese Methode durchläuft wiederholte 401-Antworten nicht in einer Schleife und behandelt 403 nicht identisch. Die geprüfte Provider-Registrierung der App belegt die Token-Bereitstellung. Eine konkrete App-Registrierung des separaten optionalen Failure-Handlers wurde nicht nachgewiesen. Daher darf die SDK-Funktionalität nicht als garantierte Ausführung der App bei jedem 401 dargestellt werden.

Die DA-Plattform-UID wird separat von `POST user/self/get-id` mit JSON `idToken` bezogen. Sie ist nicht automatisch die Profil-UID von Home.ID. MQTT-Signaturen stammen von `GET user/self/signature` und werden zusammen mit dem passenden Access-Token zwischengespeichert. Siehe [Details zur Cloud-Verbindung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md#platform-identity-rest-authorization-and-mqtt-signature).

## Fehlerbehandlung und Implementierungslücken

`OneIdAuth.Q` setzt ein Verbindungs-Timeout von 15000 ms, den Content-Type POST-Formular und wertet Antworten von 200 bis 299 als Erfolg. Andernfalls wird der Fehlerstream gelesen und null zurückgegeben. Ausnahmen führen nach der Bereinigung ebenfalls zu null. In dieser Methode ist kein Read-Timeout gesetzt, und OAuth-Fehler (`invalid_grant`, retry-after usw.) werden nicht strukturiert zugeordnet. Refresh- und Code-Aufgaben fangen Ausnahmen ab und liefern ein null-Konto zurück. Sie legen weder eine Wiederholungs- oder Backoff-Strategie noch eine Regel für das Ablaufen dauerhafter Anmeldungen oder für Widerrufe fest. Die App protokolliert in einigen Debug-Pfaden URLs, Request-Bodies und PHAccount.toString (das Tokens enthält). Diese Logausgabe darf niemals in einen Adapter übernommen werden.

Ein späterer autorisierter Test akzeptierte den registrierten mobilen Callback mit PKCE/State dieses Adapters, tauschte Tokens aus und ermittelte einen AC0651. Ein lokaler Proxy-Prototyp fing den Callback ebenfalls automatisch ab. Dies ist ein Laufzeitergebnis für ein einzelnes Konto. Es ist weder eine Support-Zusage des Anbieters noch eine Berechtigung, einen Callback für ein anderes Konto zu registrieren.

Der Adapter verwendet nun den direkten E-Mail-OTP- und passiven PKCE-Ablauf, der in der [Home-Assistant-Home.ID-Integration](https://github.com/renaudallard/homeassistant_philips_homeid/blob/ea3d1b76834adee15abc39165fe4f4e4333d126a/custom_components/philips_homeid/cloud_auth.py) dokumentiert ist. Er ruft `accounts.auth.otp.email.sendCode` auf, verifiziert über `accounts.auth.otp.email.login`, erhält einen OAuth-Kontext mit `prompt=none` und fordert einen `gmidTicket` von `socialize.getIDs` an. Anschließend wird `authorize/continue` abgeschlossen, bevor der Code am vom Discovery-Dokument angegebenen Endpunkt `/token` eingelöst wird. Ein Browser-Proxy ist nicht mehr vorhanden. Die E-Mail-Adresse wird zusammen mit den Konto-Tokens gespeichert. Verifizierungscode und Gigya-Sitzung werden nicht in der nativen Konfiguration abgelegt. Das aktuelle Verhalten für Benutzer und die Grenzen der Verifizierung finden Sie unter [Cloud-Einrichtung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md).

Noch nicht belegt sind: die integrierte Admin-Anmeldung per E-Mail-Code, Unterschiede bei Land- und Kontomigration, weitere Einwilligungs- und Anmeldewege, genaue Fehlerantworten, Refresh-Token-Rotation und Gültigkeitsregeln, das Verhalten bei Abmeldung und Widerruf, die Wiederherstellung nach einem Prozessabbruch, die optionale Registrierung eines Fehlerbehandlers im SDK sowie das Verhalten von Konto und Geräten im Live-Betrieb. Öffentliche Konstanten und Offline-Fixtures machen die Rekonstruktion wiederholbar. Sie belegen jedoch weder eine funktionierende Cloud-Integration noch die Berechtigung, die serverseitige Registrierung des mobilen Clients zu nutzen.

## Speicherung der Adapter-Zugangsdaten

Die Adapter-Implementierung befindet sich in [`cloudAccount.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudAccount.js), [`cloudAdmin.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudAdmin.js) und [`cloudTokenStore.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudTokenStore.js).

Bei der expliziten Anmeldung werden Access-, Refresh- und ID-Token in flachen nativen Feldern gespeichert, die sowohl in `encryptedNative` als auch in `protectedNative` deklariert sind. Die E-Mail-Adresse des Kontos ist in `protectedNative` aufgeführt. Verifizierungscode und Gigya-Verifizierungssitzung bleiben nur temporär. Admin-Nachrichten erfordern die vom Controller weitergegebene Identität des eingebauten Admins oder eine Mitgliedschaft in `system.group.administrator`. Ein `user`-Feld, das im Request-Payload übergeben wird, wird nicht vertraut. Fehlender Benutzerkontext oder fehlgeschlagene Gruppenabfragen verweigern den Zugriff.

Die routinemäßige Aktualisierung speichert einen JSON-Envelope in `auth.tokens`. Dessen Token-Payload wird mit dem Installationsgeheimnis über `adapter.encrypt()` verschlüsselt. Der Zustand hat Objekt- und State-ACLs, die nur für Administratoren zugänglich sind, und ist nicht durch Benutzer beschreibbar. Native Schutzlisten verschlüsseln Zustände nicht. Verschlüsselung und Entschlüsselung erfolgen explizit. Ein anfänglicher Fingerprint des nativen Refresh-Tokens bindet den Envelope an die gespeicherte Anmeldung. Fehlen Zustände, werden die nativen Zugangsdaten verwendet. Beschädigte Zustände führen zu einem sicheren Abbruch, da die nativen Zugangsdaten durch eine Rotation des Anbieters möglicherweise bereits ersetzt wurden.

Eine explizite Anmeldung aktualisiert die native Konfiguration, bevor der Envelope ersetzt wird. So bleibt bei einem fehlgeschlagenen nativen Schreibvorgang die vorherige Rotation erhalten. `adapter.updateConfig()` startet die Adapter-Instanz neu. Refresh schreibt stattdessen den Laufzeitzustand, und die Instanz läuft weiter. Beim Herunterfahren werden Kontoanfragen abgebrochen. Die Token-Wiederherstellung und Persistenz werden abgeschlossen, bevor das Entladen endet. Es wird weder eine Token-Datei noch ein benutzerdefiniertes Verzeichnis für Dateisicherungen verwendet.

`info.cloudTokenExpiresAt` stellt das Ablaufdatum des Access-Tokens als Unix-Millisekunden bereit (`value.time`). Beim Start ist der Wert null, wenn kein gespeichertes Token verfügbar ist. Der Wert ist schreibgeschützt und bestätigt und wird nach der Wiederherstellung und Speicherung der Tokens aktualisiert. Er beschreibt das Access-Token, nicht die Lebensdauer des Refresh-Tokens oder den aktuellen Zustand des Dienstes. Schlägt der diagnostische Schreibvorgang fehl, wird ein erfolgreich gespeicherter Refresh-Token dadurch nicht ungültig.

Dies nutzt die unterstützten [Verschlüsselungs-APIs](https://github.com/ioBroker/ioBroker.docs/blob/master/docs/en/dev/adaptersecurity.md#manually-encrypt-and-decrypt-sensitive-data) und [State-APIs](https://github.com/ioBroker/ioBroker.js-controller/blob/master/packages/controller/doc/classes/AdapterClass.md). Installationsadministratoren können weiterhin auf die Zugangsdaten zugreifen. Synthetische Tests decken Speicherung, Anmeldeänderungen und Herunterfahren ab. Die Rotation beim Anbieter und die Wiederherstellung nach einem Neustart sind dagegen nicht verifiziert.