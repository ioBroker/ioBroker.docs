---
title:       "Authentifizierung"
lastChanged: "05.12.2026"
---

# Authentifizierung

!> In einer frischen Installation ist **keine Anmeldung** aktiv. Wer die Adresse
des Servers kennt, kann den Admin öffnen und alles ändern. Im abgeschotteten
Heimnetz ist das bequem, sobald ioBroker aber darüber hinaus erreichbar ist, ist
es das erste, was eingeschaltet gehört.

Die Anmeldung wird **je Instanz** eingeschaltet, nicht einmal für das ganze
System. Jede Oberfläche bringt einen eigenen Webserver mit und hat deshalb einen
eigenen Schalter: der Admin, jede `web`-Instanz, `vis` über die zugehörige
`web`-Instanz und so weiter. Die Benutzer und Gruppen sind dabei überall
dieselben, siehe
[Zugriffsverwaltung](/docs/config/userrights.md).

## Der Admin

Im Reiter **Instanzen** öffnet der Schraubenschlüssel an `admin.0` die
Konfiguration:

<img src="media/config_admin_authentifizierung.png" alt="Die allgemeinen Einstellungen der Admin-Instanz" width="864" />

Wichtig sind zwei Felder:

| Feld                  | Bedeutung                                                                                                                         |
|-----------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| **Authentifizierung** | Schaltet die Anmeldemaske ein. Ohne Haken kommt jeder ohne Passwort hinein.                                                       |
| **Ausführen als**     | Legt fest, mit wessen Rechten gearbeitet wird, solange keine Anmeldung stattfindet. Voreingestellt ist `admin`, also Vollzugriff. |

Vorgehen:

1. Im Reiter [Benutzer](/docs/admin/users.md)
   dem Benutzer `admin` ein Passwort geben. **Vorher** nicht die
   Authentifizierung einschalten, sonst gibt es nichts, womit man sich anmelden
   könnte.
2. Das Passwort notieren, bevor es weitergeht.
3. In den Einstellungen von `admin.0` den Haken bei **Authentifizierung**
   setzen und speichern. Die Instanz startet neu.
4. Die Seite neu laden. Jetzt erscheint die Anmeldemaske.

?> Sperrt man sich aus, hilft die Kommandozeile. `iobroker set admin.0 --auth false`
schaltet die Anmeldung wieder ab. Derselbe Befehl kennt auch
`--secure` für HTTPS und `--ttl` für die Gültigkeitsdauer einer Anmeldung in
Sekunden. Alle Befehle stehen unter
[CLI](/docs/config/cli.md).

Die weiteren Felder auf dieser Seite betreffen nicht die Anmeldung: **IP** und
**Port** legen fest, worauf der Admin lauscht, **Verschlüsselte Verbindung
(HTTPS)** gehört zur
[Verschlüsselung](/docs/config/encryption.md),
und **ACME-Challenges beantworten** braucht der `acme`-Adapter, um sich ein
Let's-Encrypt-Zertifikat zu holen, ohne dass der Admin dafür gestoppt werden
muss.

Im Reiter **Zugriff auf Instanzen (Einfacher Modus)** lässt sich zusätzlich
einschränken, welche Instanz-Konfigurationsseiten überhaupt erreichbar sind und
welche Benutzer sie öffnen dürfen.

## Der web-Adapter

Bei `web.0` heißt der Schalter **Authentifikation** und sitzt direkt neben der
Verschlüsselung:

<img src="media/config_web_authentifizierung.png" alt="Die allgemeinen Einstellungen der web-Instanz" width="900" />

Solange er aus ist, sind die beiden Reiter **Zugangsliste** und
**Benutzerzugriffsliste** ausgegraut. Mit eingeschalteter Anmeldung werden sie
nutzbar und erlauben es, den Zugriff auf einzelne Seiten und je Benutzer weiter
einzugrenzen.

?> Wer den Zugriff nur für vis braucht, schaltet die Anmeldung an der
`web`-Instanz ein, unter der vis läuft. vis selbst hat keinen eigenen
Webserver.

## Zwei-Faktor-Anmeldung

Ein Passwort lässt sich erraten oder abgreifen. Mit der Zwei-Faktor-Anmeldung
braucht man zusätzlich einen sechsstelligen Code, den eine Authenticator-App auf
dem Telefon alle 30 Sekunden neu erzeugt, zum Beispiel Google Authenticator,
Microsoft Authenticator, Aegis oder 2FAS.

Möglich ist das ab **Admin 8.3.13** und **web 9.7.0**. Die Einstellung gehört
zum Benutzer, nicht zur Instanz: Wer sie einmal einschaltet, braucht den Code am
Admin und an jeder `web`-Instanz. Voraussetzung ist, dass die Anmeldung an der
Instanz eingeschaltet ist, wie oben beschrieben.

### Einschalten

Jeder Benutzer richtet sie für sich selbst ein:

1. Im Admin unten links auf den eigenen Benutzernamen klicken und
   **Zwei-Faktor-Anmeldung** wählen.
2. Den QR-Code mit der Authenticator-App scannen oder den Schlüssel darunter von
   Hand in die App eintragen.
3. Den Code, den die App anzeigt, in das Feld **Code** eingeben und
   **Einschalten** wählen.
4. Die angezeigten **10 Ersatzcodes** sicher aufbewahren, am besten ausgedruckt
   oder im Passwortmanager.

<img src="media/zwei_faktor_einrichten.webp" width="800" alt="Der Dialog Zwei-Faktor-Anmeldung mit QR-Code, Schlüssel und Feld für den Code" />

Bei der nächsten Anmeldung fragt die Anmeldeseite nach dem Passwort zuerst den
Code ab. Für diesen zweiten Schritt bleiben 5 Minuten Zeit. Statt des Codes
funktioniert auch einer der Ersatzcodes, jeder genau einmal. Falsche Codes
zählen wie falsche Passwörter: Nach zu vielen Versuchen sperrt die Instanz
weitere Anmeldungen eine Weile.

!> Ein Benutzer mit Zwei-Faktor-Anmeldung kann sich **nicht mehr nur mit dem
Passwort** anmelden. Das betrifft auch alles, was sich ohne Anmeldeseite
anmeldet: Basic Authentication, Benutzer und Passwort in der Adresse
(`?user=...&pass=...`) und Verbindungen über Socket mit Benutzername und
Passwort. Skripte, Apps und Geräte, die sich so anmelden, brauchen einen
eigenen Benutzer ohne Zwei-Faktor-Anmeldung oder einen Token.

### Telefon verloren

Ein Administrator schaltet die Zwei-Faktor-Anmeldung eines anderen Benutzers im
Reiter [Benutzer](/docs/admin/users.md) im Dialog dieses Benutzers wieder ab.
Hat sich der Administrator selbst ausgesperrt und keinen Ersatzcode mehr, hilft
die Kommandozeile, hier für den Benutzer `admin`:

```
iobroker object set system.user.admin common.externalAuthentication.totp=null
```

## Single Sign-on mit OpenID Connect

Wer schon einen eigenen Anmeldedienst betreibt, zum Beispiel Keycloak oder
Authentik, kann sich darüber auch an ioBroker anmelden. Die Anmeldeseite zeigt
dann zusätzlich die Schaltfläche **Single Sign-on**. Benutzername und Passwort
funktionieren weiterhin.

Das Verfahren heißt OpenID Connect (OIDC). Der Admin kann es ab **8.0.22**, der
`web`-Adapter ab **9.7.0**. Wer den Admin dafür nutzt, sollte mindestens
**8.3.5** installiert haben: Vorher standen die Token nach der Anmeldung in der
Adresszeile und damit im Browserverlauf und in den Protokollen eines Reverse
Proxy.

### Wie die Zuordnung funktioniert

ioBroker legt über Single Sign-on **keine Benutzer an**. Die Identität beim
Anmeldedienst wird mit einem bestehenden ioBroker-Benutzer verknüpft, und wer
sich darüber anmeldet, hat genau die Rechte dieses Benutzers. Ein deaktivierter
Benutzer kommt auch über Single Sign-on nicht hinein. Eine Identität, die mit
keinem Benutzer verknüpft ist, wird abgewiesen.

Verknüpft wird im Admin: Im Reiter [Benutzer](/docs/admin/users.md) den
Benutzer öffnen und dort Single Sign-on hinzufügen. Der Browser wechselt kurz
zum Anmeldedienst und kommt danach zurück. Die Verknüpfung gilt für den Admin
und für `web` gleichermaßen.

!> Wer Single Sign-on schon mit einem Admin **vor 8.3.4** aktiv hatte, sollte
im Reiter **Benutzer** prüfen, ob jede Verknüpfung zum richtigen Konto gehört,
und falsche lösen.

### Einrichten

Beim Admin stehen die Felder im Reiter **Single Sign-on** der Einstellungen von
`admin.0`, beim `web`-Adapter in den Einstellungen der `web`-Instanz. Gebraucht
werden:

| Feld | Bedeutung |
|---|---|
| **Issuer** | Die Adresse des Anmeldedienstes, bei Keycloak etwa `https://keycloak.example.com/realms/home`. Alles Weitere liest ioBroker selbst von dort. |
| **Client-ID** | Der Client, der beim Anmeldedienst für diese Instanz angelegt wurde. |
| **Client-Secret** | Optional. Leer lassen bei einem öffentlichen Client, der dann PKCE nutzt. Das Secret wird verschlüsselt gespeichert. |
| **Scopes** | Voreingestellt `openid profile email`. Nötig ist nur `openid`. |
| **Öffentliche Adresse** | Die Adresse, unter der die Instanz von außen erreichbar ist. Hinter einem Reverse Proxy ist sie nötig, sonst stimmt die Rücksprungadresse nicht. |

Ohne Issuer und Client-ID bleibt Single Sign-on aus, und die Anmeldeseite bietet
es nicht an.

Beim Anmeldedienst wird als Rücksprungadresse (Redirect URI) genau
`https://<Server>:<Port>/sso-callback` der jeweiligen Instanz eingetragen, ohne
Platzhalter. Die Einstellungen zeigen die passende Adresse an. Für Keycloak gilt
außerdem:

* Am besten je einen Client für den Admin und für `web` im selben Realm
  anlegen. Die Verknüpfung im Admin gilt dann auch für `web`.
* Nur den *Standard flow* einschalten.
* Keycloak verlangt HTTPS für alle Rücksprungadressen außer `localhost`. Die
  Instanz braucht also die [Verschlüsselung](/docs/config/encryption.md) oder
  eine öffentliche Adresse mit HTTPS.

### Gut zu wissen

* Nach dem Abmelden von ioBroker bleibt man beim Anmeldedienst angemeldet. Der
  nächste Klick auf **Single Sign-on** meldet deshalb oft ohne Passwort wieder
  an.
* Single Sign-on fragt keinen Code der Zwei-Faktor-Anmeldung von ioBroker ab.
  Den zweiten Faktor verlangt in diesem Fall der Anmeldedienst selbst.
* Beim `web`-Adapter schließen sich Single Sign-on und die
  **Benutzerzugriffsliste** mit *Zugriff auf Weboberfläche als* aus. Die
  Einstellungen lassen nur eines von beiden zu.

## Was danach zu prüfen ist

Adapter, die selbst auf eine dieser Oberflächen zugreifen, brauchen nun
Zugangsdaten. Das betrifft vor allem Verbindungen von außen und Skripte, die
über HTTP auf `web` zugreifen. Nach dem Umstellen deshalb einmal das
[Protokoll](/docs/admin/log.md) ansehen und
auf Meldungen über abgewiesene Anfragen achten.

!> Anmeldung allein reicht nicht, wenn ioBroker aus dem Internet erreichbar ist.
Das Passwort geht sonst unverschlüsselt über die Leitung. Dann gehört die
[Verschlüsselung](/docs/config/encryption.md)
dazu, oder besser der Weg über den
[cloud-Adapter](/docs/cloud/viz.md), der ganz
ohne offene Ports auskommt.
