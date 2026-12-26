![Logo](admin/opcua.png)
# ioBroker OPC-UA Adapter

![Number of Installations](http://iobroker.live/badges/opcua-installed.svg) ![Number of Installations](http://iobroker.live/badges/opcua-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.opcua.svg)](https://www.npmjs.com/package/iobroker.opcua)
[![Downloads](https://img.shields.io/npm/dm/iobroker.opcua.svg)](https://www.npmjs.com/package/iobroker.opcua)
[![Test and Release](https://github.com/ioBroker/ioBroker.opcua/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/ioBroker/ioBroker.opcua/actions/workflows/test-and-release.yml)

[![NPM](https://nodei.co/npm/iobroker.opcua.png?downloads=true)](https://nodei.co/npm/iobroker.opcua/)

The adapter works either as **OPC UA client** (it connects to a PLC or another OPC UA server and mirrors the chosen variables as ioBroker states) or as **OPC UA server** (it publishes ioBroker states to OPC UA clients like SCADA systems, Node-RED or UaExpert). Choose the mode in the settings.

## Client

### Connection
- Enter the endpoint URL of the server, e.g. `opc.tcp://192.168.1.10:4840`.
- **Find endpoints** asks the server which security modes, policies and login types it offers. Click on a line to take over its security settings.
- **Test connection** connects once with the entered settings (the instance must run) and shows the name and version of the server, or the reason why it failed.
- Authentication: anonymous, user name and password, or certificates of ioBroker.
- Without selected certificates the adapter creates its own self signed certificate (in the data folder of the instance, `pki/own`). If the server refuses the connection, trust this certificate on the server.
- **Trust unknown certificates automatically** (default on): if disabled, an unknown server certificate is stored in `pki/rejected` and the connection is refused. Move the file to `pki/trusted/certs` to trust it.
- The adapter reconnects automatically after a lost connection, restores the session and the subscription.

### Choosing variables
In the tab **Client** the address space of the server is shown. Activate the check box of a variable to create an ioBroker state for it. Variables with children (members of a structure, properties like the unit) can be expanded. A node can also be added by its node ID, e.g. `ns=3;s="DB_Data"."Value"`.

For every variable the adapter reads the data type, access level, description, engineering unit and range, and creates the state with matching `type`, `role`, `unit`, `min`, `max`, `read` and `write`.

### Values
- The values come by subscription, not by polling.
- Structures (e.g. UDTs of S7-1500) are shown as JSON and can be written as JSON too.
- Arrays are shown as JSON arrays.
- The OPC UA status is written as quality `q` of the state: a bad value keeps its last value with `q` = `0x41` (or `0x42` when the device is not connected, `0x84` on a sensor failure, `0x44` on a device failure), an uncertain value gets `q` = `0x40`.
- When the connection is lost, all states get `q` = `0x42`.
- Write a value with `ack=false` to send it to the server. If the server accepts it, the state is confirmed with `ack=true` (can be disabled). If the server refuses it, a warning with the reason is logged.

### Subscription settings
| Setting             | Default | Description                                                                                                                         |
|---------------------|---------|-------------------------------------------------------------------------------------------------------------------------------------|
| Publishing interval | 1000 ms | How often the server sends the collected changes                                                                                    |
| Sampling interval   | 100 ms  | How often the server reads the values internally                                                                                    |
| Queue size          | 10      | How many changes per variable the server keeps between two publishings                                                              |
| Deadband            | none    | `absolute`: report only changes bigger than the value, `percent`: in percent of the EU range. Only for numbers                    |
| Time stamp          | local   | `local`: time of receipt in ioBroker, `source`: time stamp of the PLC, `server`: time stamp of the OPC UA server                    |

Sampling interval, queue size and deadband can be set per variable in `native` of its object: `samplingInterval`, `queueSize`, `deadbandType` (`none`, `absolute` or `percent`) and `deadbandValue`.

### Use in scripts
The client offers the following commands with `sendTo`. A node can be given by its node ID or by the ID of its ioBroker state.

```js
// read one or several nodes
sendTo('opcua.0', 'read', 'ns=3;s="DB_Data"."Temperature"', result => {
    // {nodeId, value: {dataType, value}, statusCode: {value, name}, q, sourceTimestamp, serverTimestamp}
    log(JSON.stringify(result));
});
sendTo('opcua.0', 'read', ['ns=2;i=1001', 'ns=2;i=1002'], results => log(JSON.stringify(results)));

// write a value (the data type is read from the server, if not given)
sendTo('opcua.0', 'write', { nodeId: 'ns=2;i=1001', value: 42 }, result => {
    if (result.error) {
        log(`Cannot write: ${result.error}`, 'warn');
    }
});
// write a structure as JSON
sendTo('opcua.0', 'write', { nodeId: 'ns=3;s="DB_Data"."Recipe"', value: { speed: 10, name: 'test' } });

// call a method
sendTo('opcua.0', 'call', { objectId: 'ns=2;s=Machine', methodId: 'ns=2;s=Machine.Start', inputArguments: [1, 'auto'] }, result => {
    // {statusCode, outputArguments: [...]}
    log(JSON.stringify(result));
});

// read the history of a variable (if the server keeps it)
sendTo('opcua.0', 'history', { nodeId: 'ns=2;i=1001', start: Date.now() - 3600000, end: Date.now(), count: 100 }, result => {
    // {result: [{val, ts, q}, ...]}
    log(JSON.stringify(result));
});

// browse the address space
sendTo('opcua.0', 'browse', 'ns=0;i=85', result => log(JSON.stringify(result.list)));

// subscribe a node (creates the state) or unsubscribe it
sendTo('opcua.0', 'add', { nodeId: 'ns=2;i=1001' });
sendTo('opcua.0', 'del', { nodeId: 'ns=2;i=1001' });
```

Every command answers with `{error: 'text'}` if it fails.

## Server
The server publishes all states that match the masks, e.g. `javascript.0.*, hm-rpc.0.*`. The URL is `opc.tcp://<host>:<port>/UA/<name>` (default port 4840).

- The address space follows the structure of the ioBroker objects (folder `IOBroker`, then one folder per instance, e.g. `javascript.0`). The node ID of a variable is `ns=1;s=<state ID>`.
- Supported types: number (`Double`), string, boolean and JSON (as string). Name, description, unit and range of the state are published (numbers with unit or range as `AnalogItem` with `EngineeringUnits` and `EURange`).
- Changes are pushed immediately to the subscribed clients. The quality `q` of a state is published as OPC UA status.
- A client may write a state, if `common.write` is not `false`. The value is set with `ack=false`, so that the adapter of the state executes it. Reading a value never changes the state.
- New and deleted states are added to or removed from the address space while the server runs.
- The tab **Server** shows the endpoints, the number of published states and the connected clients.

### Security of the server
| Setting                     | Default         | Description                                                                                       |
|-----------------------------|-----------------|---------------------------------------------------------------------------------------------------|
| Allow anonymous access      | on              | Clients may connect without user name. Disable it, if the network is not trusted                 |
| Allow ioBroker users        | off             | Clients can log in with the name and password of an ioBroker user                                 |
| Additional user             |                 | A user with password just for OPC UA                                                              |
| Read only                   | off             | Clients cannot write any value                                                                    |
| Minimal security            | none            | `sign` or `signAndEncrypt` forbids unencrypted connections                                        |
| Server certificate          | self signed     | A self signed certificate is created for every installation, or the certificates of ioBroker are used |

Offered security policies: None (only if allowed), Basic256Sha256, Aes128_Sha256_RsaOaep and Aes256_Sha256_RsaPss.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
## Changelog
### 3.2.1 (2026-12-20)
- (@GermanBluefox) Updated node-opcua to 2.196. It is an ES module now and is loaded with `require()` of Node.js 22
- (@GermanBluefox) Reading the history no longer returns the empty bounding values

### 3.2.0 (2026-12-20)
- (@GermanBluefox) Fixed the empty page on "Test connection" when the password has special characters (#353) and the test uses now the entered URL
- (@GermanBluefox) Added the search of endpoints with their security settings
- (@GermanBluefox) The client creates states with type, role, unit, min, max, read and write from the server (data type, access level, EngineeringUnits, EURange)
- (@GermanBluefox) Structures are shown as JSON and can be written (#13). Members of structures can be expanded in the browser
- (@GermanBluefox) The OPC UA status is written as quality `q`, a lost connection sets `q` of all states to `0x42`, after the reconnection the values are read again
- (@GermanBluefox) "Test connection" explains the usual reasons of a failure (wrong password, untrusted certificate, wrong security mode, wrong address)
- (@GermanBluefox) Writing checks the result of the server, the state is confirmed with `ack=true` only if the server accepted the value
- (@GermanBluefox) Fixed writing of DateTime, Int64 and arrays; values are written without time stamps, so S7 accepts them
- (@GermanBluefox) Added settings for publishing interval, sampling interval, queue size, deadband and time stamp source (also per variable)
- (@GermanBluefox) The subscription is restored after a reconnection, namespace indices are resolved by namespace URI
- (@GermanBluefox) Added the commands `read`, `write`, `call`, `history` and `browse` for scripts
- (@GermanBluefox) Nodes can be added by node ID
- (@GermanBluefox) Server: added authentication (anonymous, ioBroker users, own user), read only mode and minimal security
- (@GermanBluefox) Server: changes are pushed immediately instead of being polled every second, values written by clients are set with `ack=false`
- (@GermanBluefox) Server: reading a value by a client no longer sets the state to `ack=true`
- (@GermanBluefox) Server: name, description, unit and range of the states are published, added and deleted states are updated while running
- (@GermanBluefox) Server: the tab shows the endpoints and the connected clients
- (@GermanBluefox) New instances use the standard port 4840 of OPC UA for the server
- (@GermanBluefox) Every installation creates its own certificate now (in the data folder of the instance), instead of using the certificate delivered with the package. Clients that trusted the old certificate must trust the new one

### 3.1.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (@GermanBluefox) The port of the OPC UA server is reported to js-controller 8, which warns when a port is used twice

### 3.0.0 (2026-08-13)
* (@GermanBluefox) The adapter no longer terminates the host process in compact mode
* (@GermanBluefox) Added the missing admin dependency and the role of `info.event`
* (@GermanBluefox) Fixed the authentication with user name and password (#64)
* (@GermanBluefox) Adapter requires js-controller >= 6.0.11 now
* (proarsing) The OPC UA server was fixed and the tags are structured now like a unified namespace
* (proarsing) Connected clients are shown in `info.connection`
* (@GermanBluefox) The server uses now the configured certificates
* (@GermanBluefox) The adapter was migrated to TypeScript
* (@GermanBluefox) GUI was migrated to React 19 and MUI 9
* (@GermanBluefox) GUI uses now the design of admin 8
* (@GermanBluefox) The password is stored encrypted now. It must be entered anew
* (@GermanBluefox) The client subscribes only on its own variables and no longer on all own objects
* (@GermanBluefox) Node.js 22 is required now

### 1.2.1 (2025-07-10)
* (bluefox) GUI was migrated vite
* (bluefox) Backend was changed for new js-controller

## License
The MIT License (MIT)

Copyright (c) 2024-2026, Denis Haev (dogafox@gmail.com)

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