---
title: AI access (MCP)
lastChanged: 26.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/admin/mcp.md
hash: tE/KudMR5zRW0gOcYYn31mbwNixjF5eGb81tA5eEr1E=
---
# AI access via MCP

MCP stands for _Model Context Protocol_, an open standard through which
AI applications use the tools of other systems. ioBroker offers such an
**MCP server**. An AI client such as Claude (in the browser, in Claude
Desktop or Claude Code), ChatGPT, Codex or Gemini CLI can use it to read
data points in a targeted way, switch devices, query the history or look into
the log. Every access runs through a clearly defined tool and with the rights
of an ioBroker user.

The route is the reverse of the [AI assistant in the admin](/docs/admin/assistant.md):
there, ioBroker calls a language model and needs an API key for that.
Via MCP, the AI calls ioBroker. The normal chat subscription of the
AI provider is sufficient for this; an API key is not required.

<img src="media/mcp_claude.webp" width="900" alt="Claude Desktop fragt über MCP die Temperaturhistorie eines Raums ab" />

?> If the AI should look up information in the ioBroker documentation instead of accessing your own installation, a different server is responsible for this: the [documentation search for AI (RAG)](/docs/admin/rag.md). Both can be connected at the same time.

## Where the MCP server comes from

There are two MCP servers, both based on the same package
`@iobroker/mcp-server`:

- **The adapter [mcp](/adapters/mcp)** is the full server for external
  AI clients. It runs independently on its own port, preset to
  **8011**, or as an extension of an existing `web` instance. In that case it
  shares that instance's port, login and certificates.
- **The admin** comes with a built-in MCP endpoint. It is mainly there to
  let the AI assistant of the admin be used with a client of your own, see
  [AI assistant](/docs/admin/assistant.md), section _Without your own key_.

The **assistant** adapter uses the same tools, but internally: it brings
its own language model and does not need an external client.

## What the server offers

- **Reading and inspecting:** values of single or many data points, also with
  wildcards such as `hue.0.*.brightness`; object search by name, role, room or
  adapter; the device list grouped by rooms; instances, adapters, hosts,
  rooms and functions; logs, files and system information.
- **History:** queries via the history adapters with evaluations such as minimum,
  maximum, average, percentile or integral.
- **Adapter repository:** the model can search all adapters, including those not
  yet installed, and thus answer questions such as which adapter fits a wallbox.
- **Switching:** set values, also several at once, for example "switch all lights off".
- **Changing:** change objects and files, control instances, manage adapters,
  change scripts, send messages to other adapters. These tools are switched off by
  default, see below.

## Three ways to reach the server

**1. On your own network.** If the AI client runs on a computer in the same network,
such as Claude Code, Codex or Gemini CLI, it contacts the server directly via
its local address, for example `http://192.168.1.10:8011/mcp`. Nothing needs to be reachable
from the internet. In Claude Code, one command is enough; replace the address
and port with your own:

```bash
claude mcp add --transport http iobroker http://192.168.1.10:8011/mcp
```

**2. Via the ioBroker remote access.** The client connects to
`https://mcp.iobroker.in/mcp`, and logging in uses the
[ioBroker.pro](https://iobroker.pro) account. No port has to be opened.
This is the recommended route for Claude in the browser and ChatGPT, because these
services connect from the cloud and cannot reach a local address.

Requirements:

- an ioBroker.pro account with an assistant or remote access license, see
  [cloud licenses](/docs/licenses/cloud.md),
- the [iot adapter](/docs/cloud/iot.md), in whose settings the
  MCP instance is selected.

During setup, an ioBroker login page opens. There you sign in
with the ioBroker.pro account and grant access. The AI client never gets to see
the password.

<img src="media/mcp_verbindung.webp" width="900" alt="Die Anmeldeseite von ioBroker beim Verbinden eines KI-Clients" />

**3. Directly from the internet.** Your own installation is reachable over HTTPS
from the internet, via port forwarding or a reverse proxy.
Login uses an ioBroker user; the clients use OAuth for this,
meaning a login in the browser. Except for `localhost`, HTTPS is mandatory. Behind
a reverse proxy, the public address must be entered in the adapter.

### Entering it in the clients

- **Claude in the browser and Claude Desktop:** create ioBroker as a custom
  connector. This works in all plans, including the free plan with one connector.
- **ChatGPT:** this requires developer mode, which is available from the Plus plan onward.
- **Claude Code, Codex, Gemini CLI:** enter the address as an HTTP MCP server,
  as shown above.

Ready-made instructions for ChatGPT and Claude are in the documentation of the
[mcp adapter](/adapters/mcp).

## Rights and security

A model can only inspect and change what it has access to. Two
settings decide this.

**The user.** All access runs with the rights of an ioBroker user.
With login, this is the logged-in user; without login, the default user set in the
adapter. The most effective approach is a dedicated user for the
AI with restricted rights, see [Users](/docs/admin/users.md).

**The permissions.** All options that change the system are switched off by
default: changing objects and files, controlling instances, managing adapters,
changing scripts and sending messages to other adapters. If an option is off,
the tool is not offered to the model at all. Only enable what you really need.

<img src="media/mcp_einstellungen.webp" width="900" alt="Die Einstellungen des mcp-Adapters mit den Freigaben" />

!> Without login, anyone on your own network can access the MCP server. This is
only justifiable in a trusted network, and the default user should then not be `admin`.

?> Before dangerous actions such as deleting an object or stopping an
instance, suitable clients ask for confirmation by default. What the model reads,
objects, values and logs, is sent to the provider of the AI client.