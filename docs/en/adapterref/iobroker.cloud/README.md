---
chapters: {"pages":{"en/adapterref/iobroker.cloud/README.md":{"title":{"en":"ioBroker cloud adapter"},"content":"en/adapterref/iobroker.cloud/README.md"},"en/adapterref/iobroker.cloud/doc/ifttt.md":{"title":{"en":"How to use IFTTT with ioBroker"},"content":"en/adapterref/iobroker.cloud/doc/ifttt.md"},"en/adapterref/iobroker.cloud/doc/tasker.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.cloud/doc/tasker.md"}}}
---
![Logo](admin/cloud.png)
# ioBroker cloud adapter

![Number of Installations](http://iobroker.live/badges/cloud-installed.svg) ![Number of Installations](http://iobroker.live/badges/cloud-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.cloud.svg)](https://www.npmjs.com/package/iobroker.cloud)
[![Downloads](https://img.shields.io/npm/dm/iobroker.cloud.svg)](https://www.npmjs.com/package/iobroker.cloud)

[![NPM](https://nodei.co/npm/iobroker.cloud.png?downloads=true)](https://nodei.co/npm/iobroker.cloud/)

This adapter allows connection from the internet through ioBroker cloud to local installation of ioBroker.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** 
For more details and for information how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Settings
### APP-KEY
To use cloud adapter, you should first get the APP-Key on [https://iobroker.net](https://iobroker.net).

This is application key that the user can get on [https://iobroker.net](https://iobroker.net) site. Please get the key there and enter it here.

![Intro](img/intro.png)

### Instance
All requests from cloud adapter will be routed to specific WEB Instance. User must specify here the WEB instance; that will be shown to user, when he logs in https://iobroker.net site.

### Rights
The account on iobroker.net or iobroker.pro does not decide what can be accessed in ioBroker. The rights come from the "access as" user (`defaultUser`) of the instances:

- Pages and files of web, admin and lovelace are requested with the user of the corresponding instance.
- Lovelace states are read and written with the user of the lovelace instance.
- Objects, states and files requested by the pages of web and admin run as the user of the WEB instance. Web and admin share this connection, so there is only one user for both. Without a WEB instance, the user of the admin instance is taken, and otherwise that of the lovelace instance.

If you allow admin access and the WEB instance has another user than the admin instance, admin will have only the rights of the WEB user. The adapter writes a warning to the log in this case.

Restricted users are not checked for each single change event: if such a user may subscribe to states or objects, it receives the changes of everything matching the pattern, as on any other ioBroker web socket.

### jarvis
Only on ioBroker.pro. With an instance chosen in "Allow jarvis access", the pages of jarvis in the cloud reach jarvis of this installation: for every browser the adapter opens a connection to the socket of jarvis on this machine (port 8400 + number of the instance, or the socket port set in jarvis; with TLS, if jarvis has its certificates) and passes the messages on without reading them.

jarvis itself does not check users: whoever opens jarvis via the cloud has all its rights. The cloud lets in only the owner of the account and visitors who may use admin.

### Allow self-signed certificates
If you use standard iobroker.net cloud, you can deactivate it. This option is only important if your own cloud is used.

### Alexa settings
***Alexa is not supported in `cloud` adapter anymore. Use ioBroker.iot adapter for that.***

## IFTTT
[instructions](/#/docs/adapterref/iobroker.cloud/doc/ifttt.md)

## Services
There is a possibility to send messages to cloud adapter.
If you call `[POST]https://iobroker.net/service/custom_<NAME>/<user-app-key>` und value as payload.

```bash
curl --data "myString" https://iobroker.net/service/custom_test/<user-app-key>
```

If you set in the settings the field "White list for services" the name *custom_test*, and call with "custom_test" as the service name, the state `cloud.0.services.custom_test` will be set to `myString`.

You may write "*" in whitelist and all services will be allowed.

From version 2.0.5 you can use GET request in form `[GET]https://iobroker.net/service/custom_<NAME>/<user-app-key>/<data>` to place the `\<data\>` into `cloud.0.services.custom_\<NAME\>`.

Here you can find instructions on how to use it with [tasker](/#/docs/adapterref/iobroker.cloud/doc/tasker.md).

IFTTT service is allowed only if an IFTTT key is set.

Reserved names are `ifttt`, `text2command`, `simpleApi`, `swagger`. These must be used without the `"custom_"` prefix.

### text2command
You may write `text2command` in whitelist, you can send POST request to `https://iobroker.net/service/text2command/<user-app-key>` to write data into `text2command.X.text` variable.

"X" can be defined in settings by the "Use text2command instance" option.

### simpleApi
You can use the following commands (only pro):
- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/get/stateID` - to read state value => `{"val":103.516,"ack":true,"ts":1604132484682,"q":0,"from":"system.adapter.admin.0","lc":1604132469672,"result":"OK"}`
- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/getPlainValue/stateID` - to read state value => `103.641`
- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/set/stateID?value=1` - to set state value => `{"result":"OK"}`

**Don't forget to add `simpleApi` to allowed services in the configuration.**

### Limitations
If HTTPs (Security) or authentication is enabled on a defined web-instance, it does not work.

You can deactivate HTTPS and authentication on this web instance, but better is to create a new web instance that is bound to `localhost` and select this instance in cloud-settings.

## Remote shell (SSH)
On **pro** the cloud can act as an SSH jump host so you reach a shell (or any TCP service) on this machine
from anywhere, authenticated with your cloud e-mail and password. The inner SSH connection is end-to-end
encrypted between your client and the local `sshd`, so the cloud only forwards bytes.

Turn it on under **Remote shell** in the adapter settings:
- **Enable remote shell** — off by default.
- **Allowed destinations** — a table of rules; a destination is allowed when any row matches it. This is
  the authoritative allow-list, the cloud opens nothing the adapter does not permit. Each row has:
  - **Host** — a single IP or hostname (`127.0.0.1`, `localhost`), a wildcard (`192.168.*`), a CIDR
    (`192.168.1.0/24`), or a range (`192.168.1.10-192.168.1.50`).
  - **Ports** — a list and/or ranges (`22`, `22, 8081`, `8000-8100`), or empty / `*` / `all` for any port.

  Default: `127.0.0.1` and `localhost`, any port (this machine only). So one row can expose only SSH on
  the ioBroker box while another opens a whole subnet, e.g. `127.0.0.1 → 22` plus `192.168.1.0/24 → *`.

Then connect (with your own sshd moved off port 22, and `pi` being a user on this machine):
```bash
ssh -J <email>@iobroker.pro pi@localhost
```
`-L 8081:localhost:8081` tunnels the admin UI, `scp`/`sftp` copy files, and so on. UDP is not carried
(so KNXnet/IP over UDP needs a TCP-capable gateway or a VPN).

On start the adapter probes whether an SSH server is reachable on `127.0.0.1:22` and publishes the result
in the state **`info.sshAvailable`**. The settings page reads that state live: when no SSH server is found
(or the account is not pro) it shows a hint and **hides the remote-shell settings entirely**, so they only
appear when enabling them can actually reach a shell.

## Android application
With the new android application the location of variables for brightness and location has been changed.

Now they could be found in `cloud.X.devices.NAME`: 
- `cloud.X.devices.NAME.brightness`
- `cloud.X.devices.NAME.currentLocation`.
- `cloud.X.devices.NAME.batteryLevel`
- `cloud.X.devices.NAME.batteryState`.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 7.2.0 (2026-12-28)
* (@GermanBluefox) Updated `@iobroker/socket-classes` to 2.14.3: it reads the repositories of js-controller 8, and host commands that do more than read information need the permission to execute commands
* (@GermanBluefox) Updated packages

### 7.1.1 (2026-12-12)
* (@GermanBluefox) 7.1.0 was not published: its tests could not set up js-controller 8, which has no install script any more. The tests use @iobroker/testing 6.3.4 now, which does it

### 7.1.0 (2026-12-12)
* (@GermanBluefox) jarvis via the cloud (only pro): the new setting "Allow jarvis access" chooses the jarvis instance, and the adapter passes the messages of jarvis in the cloud to its socket on this machine. A cloud without jarvis does not use it. Before, jarvis in the cloud tried to reach port 8400 of the cloud and did not connect

### 7.0.0 (2026-11-28)
* (@GermanBluefox) (breaking) The adapter speaks only socket.io 4, with every address: `https://` and `wss://` name the same now. The clouds iobroker.net and iobroker.pro and their first address (port 10555) speak socket.io 4 and 1.7. socket.io-client 1.7 with its old dependencies is gone, and with it the way back to socket.io 1.7 when socket.io 4 could not be reached. An own cloud has to speak socket.io 4
* (@GermanBluefox) An address with the scheme in upper case (e.g. `HTTPS://iobroker.pro:10555`) is connected with TLS. Before, socket.io-client 4 took it for no TLS on port 80

### 6.4.0 (2026-11-15)
* (@GermanBluefox) Prepared the switch to socket.io 4: a cloud address with `wss://` is connected with socket.io 4. If it cannot be reached, the adapter goes back to the current cloud
* (@GermanBluefox) A cloud address counts as one of ioBroker.pro if it contains "iobroker.pro", whatever protocol and port it names. Before, only `https://iobroker.pro:<port>` did, so a pro key with `wss://iobroker.pro:<port>` was sent to `https://iobroker.pro:10555`
* (@GermanBluefox) After a big answer (e.g. all objects for the editor of vis-2 via the cloud) the adapter waits longer for the pong of the cloud: as long as a slow upload needs for what was sent, at most 160 seconds. Before, it disconnected with "Ping timeout" while the answer was still on its way, and the editor never got its objects
* (@GermanBluefox) After a lost connection the adapter always comes back: if it cannot get its app-key at the start because the network or the server is away (timeout, no DNS, reset, 5xx), it tries again after 10 seconds, then twice as long each time, at most every 5 minutes. Before, only "connection refused" was retried; any other network error (e.g. `ETIMEDOUT`) ended the start, and the instance stayed alive without a connection to the cloud. The request for the app-key now gives up after 15 seconds instead of minutes. A wrong login still stops with an error

## License
The MIT License (MIT)

Copyright (c) 2016-2026 bluefox <dogafox@gmail.com>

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