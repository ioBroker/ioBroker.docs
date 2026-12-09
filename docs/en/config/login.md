---
title: Authentication
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/config/login.md
hash: IxkvzTSK+yNjl/EXTmaeG20mbWV2xnwk754JFEPke7c=
---
# Authentication

In a fresh installation **, no login** is active. Anyone who knows the server address can open the admin panel and change everything. This is convenient in a secure home network, but as soon as ioBroker is accessible beyond that network, it's the first thing that needs to be enabled.

Login is enabled **per instance** , not even for the entire system. Each interface has its own web server and therefore its own switch: the admin switch, each one. `web` -instance, `vis` about the associated `web` -instance and so on. The users and groups are the same everywhere; see [access management](/docs/config/userrights.md) .

## The admin

In the **Instances** tab, the wrench icon opens. `admin.0` the configuration:

<img src="media/config_admin_authentifizierung.png" alt="Die allgemeinen Einstellungen der Admin-Instanz" width="864" />

Two fields are important:

| Field              | Meaning                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Authentication** | Enable the login screen. Without this option, anyone can log in without a password.                            |
| **Run as**         | Determines whose rights are used until the user logs in. The default setting is... `admin`, i.e., full access. |

Proceed:

1. In the [Users](/docs/admin/users.md) tab, the user `admin` Enter a password. Do not enable authentication **beforehand** , otherwise there will be nothing to log in with.
2. Write down the password before proceeding.
3. In the settings of `admin.0` Check the box for **authentication** and save. The instance will restart.
4. Reload the page. The login form will now appear.

If you lock yourself out, the command line can help. `iobroker set admin.0 --auth false` The same command also works. `--secure` for HTTPS and `--ttl` The validity period of a login is measured in seconds. All commands are available via [the CLI](/docs/config/cli.md) .

The other fields on this page do not relate to the login: **IP** and **port** determine what the admin is listening on, **encrypted connection (HTTPS)** is part of the [encryption](/docs/config/encryption.md) , and **answering ACME challenges** is required. `acme` -Adapter to obtain a Let's Encrypt certificate without having to stop the admin.

In the **Instance Access tab (Easy Mode)** , you can further restrict which instance configuration pages are accessible and which users are allowed to open them.

## The web adapter

At `web.0` The switch is called **Authentication** and is located directly next to the encryption:

<img src="media/config_web_authentifizierung.png" alt="Die allgemeinen Einstellungen der web-Instanz" width="900" />

As long as it is disabled, the two tabs **"Access List"** and **"User Access List"** are grayed out. With login enabled, they become usable and allow you to further restrict access to individual pages and per user.

Those who only need access for vis should disable login at the `web` -Instance under which vis runs. vis itself does not have its own web server.

## Two-factor sign-in

A password can be guessed or intercepted. With two-factor sign-in, you also need a six-digit code that an authenticator app on your phone generates anew every 30 seconds, for example Google Authenticator, Microsoft Authenticator, Aegis or 2FAS.

This is available from **Admin 8.3.13** and **web 9.7.0**. The setting belongs to the user, not to the instance: once a user turns it on, the code is required at the Admin and at every `web` instance. A prerequisite is that sign-in is enabled on the instance, as described above.

### Turn on

Each user sets it up for themselves:

1. In the Admin, click your own user name at the bottom left and select **Two-factor sign-in**.
2. Scan the QR code with the authenticator app, or enter the key below it into the app by hand.
3. Enter the code shown by the app in the **Code** field and select **Enable**.
4. Store the displayed **10 backup codes** safely, preferably printed out or in a password manager.

<img src="media/zwei_faktor_einrichten.webp" width="800" alt="Der Dialog Zwei-Faktor-Anmeldung mit QR-Code, Schlüssel und Feld für den Code" />

At the next sign-in, the sign-in page asks for the code after the password. You have 5 minutes for this second step. Instead of the code, one of the backup codes also works, each one only once. Wrong codes count like wrong passwords: after too many attempts, the instance blocks further sign-ins for a while.

!> A user with two-factor sign-in can **no longer sign in with the password alone**. This also affects everything that signs in without the sign-in page: basic authentication, user and password in the address (`?user=...&pass=...`), and connections via socket with user name and password. Scripts, apps and devices that sign in this way need their own user without two-factor sign-in, or a token.

### Lost phone

An administrator can turn off another user's two-factor sign-in again in the [Users](/docs/admin/users.md) tab, in that user's dialog. If the administrator has locked themselves out and no longer has a backup code, the command line helps, here for the user `admin`:

```
iobroker object set system.user.admin common.externalAuthentication.totp=null
```

## Single sign-on with OpenID Connect

If you already run your own sign-in service, for example Keycloak or Authentik, you can also sign in to ioBroker through it. The sign-in page then additionally shows the **Single sign-on** button. User name and password continue to work.

The procedure is called OpenID Connect (OIDC). The Admin can use it from **8.0.22**, the `web` adapter from **9.7.0**. If you use the Admin for it, you should have at least **8.3.5** installed: before that, the tokens after sign-in were in the address bar, and thus in the browser history and in the logs of a reverse proxy.

### How the assignment works

ioBroker does **not create users** via single sign-on. The identity at the sign-in service is linked to an existing ioBroker user, and whoever signs in this way has exactly the rights of that user. A deactivated user cannot get in via single sign-on either. An identity that is not linked to any user is rejected.

The link is made in the Admin: open the user in the [Users](/docs/admin/users.md) tab and add single sign-on there. The browser briefly switches to the sign-in service and then returns. The link applies to the Admin and to `web` alike.

!> If you already had single sign-on active with an Admin **before 8.3.4**, check in the **Users** tab that every link belongs to the correct account, and remove any wrong ones.

### Furnish

In the Admin, the fields are in the **Single sign-on** tab of the `admin.0` settings; in the `web` adapter, they are in the settings of the `web` instance. You need:

| Field              | Meaning                                                                                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Issuer**         | The address of the sign-in service, for Keycloak for example `https://keycloak.example.com/realms/home`. ioBroker reads everything else from there itself. |
| **Client ID**      | The client that was created at the sign-in service for this instance.                                                                                      |
| **Client secret**  | Optional. Leave empty for a public client, which then uses PKCE. The secret is stored encrypted.                                                           |
| **Scopes**         | Preset to `openid profile email`. Only `openid` is required.                                                                                               |
| **Public address** | The address under which the instance can be reached from outside. Behind a reverse proxy it is required, otherwise the redirect address will not match.    |

Without issuer and client ID, single sign-on stays off, and the sign-in page does not offer it.

At the sign-in service, enter exactly `https://<Server>:<Port>/sso-callback` of the respective instance as the redirect URI, without placeholders. The settings display the matching address. For Keycloak, also note:

- It is best to create one client each for the Admin and for `web` in the same realm. The link in the Admin then also applies to `web`.
- Enable only the _Standard flow_.
- Keycloak requires HTTPS for all redirect addresses except `localhost`. The instance therefore needs the [encryption](/docs/config/encryption.md) or a public address with HTTPS.

### Good to know

- After signing out of ioBroker, you remain signed in at the sign-in service. The next click on **Single sign-on** therefore often signs you in again without a password.
- Single sign-on does not ask for the code of ioBroker's two-factor sign-in. In this case, the sign-in service itself requires the second factor.
- For the `web` adapter, single sign-on and the **user access list** with _Access to web interface as_ are mutually exclusive. The settings allow only one of the two.

## What needs to be checked next

Adapters that access one of these interfaces themselves now require login credentials. This primarily affects external connections and scripts that access these interfaces via HTTP. `web` Access it. After switching over, therefore, check the [log](/docs/admin/log.md) and look for messages about rejected requests.

Simply logging in is not enough if ioBroker is accessible from the internet. Otherwise, the password is transmitted unencrypted. [Encryption](/docs/config/encryption.md) is then required, or better yet, using the [cloud adapter](/docs/cloud/viz.md) , which doesn't require any open ports.