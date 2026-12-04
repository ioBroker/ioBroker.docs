---
title: AI assistant
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/admin/assistant.md
hash: 3Fk8abNeA+ysfxkLHmxHvg0S16tLAtPgxAbi9hCM3o4=
---
# The AI assistant in Admin

Since Admin 8, a floating button sits at the bottom right, behind which an
assistant is hidden. It answers questions about your own installation, suggests adapters for
a device or service and, if requested, can also make changes.

<img src="media/admin_assistent_knopf.webp" width="900" alt="Der Admin mit der schwebenden Schaltfläche des Assistenten unten rechts" />

_The button at the bottom right, here above the object list: one click opens the
assistant._

!> **The language model does not come from ioBroker.** Admin provides the operation,
but everyone brings their own access to a model: an account with a provider or a model in their
own network. The respective provider determines what this access requires.
By default, the assistant is **off**.

## Turn on

The assistant depends on the MCP access of Admin, and that is disabled by default.
Two steps are required:

1. In the **instance settings of Admin**, remove the checkmark next to _Disable assistant in the
   user interface_.
2. Enter the **provider**, **API key** and **model**. This is done in a central place under
   **System**, tab **AI** (see
   [System settings](/docs/admin/settings.md#weitere-reiter)). The same
   setting is also used by the AI chat in the JavaScript adapter and the
   assistant adapter, so you only enter it once.

As long as this has not been set up, the assistant responds with a note to first
configure the provider, credentials and model.

?> If you do not want to see the button without disabling access, hide it via
_Hide assistant button_.

<img src="media/admin_assistent_chat.webp" width="900" alt="Der geöffnete Chat des Assistenten neben der Objektliste im Admin" />

_The opened assistant: it answers in the column on the right, while the
interface remains next to it. The switch for actions is located at the top of the window\._

## Read only or act

The assistant knows two operating modes. In **Read only** it examines the
system and responds. In the mode with actions, it may also do something,
such as installing an adapter or changing a setting. It does not do this silently:
it shows in advance which actions it intends to perform and waits
for confirmation.

## Without your own key: an external client

If you do not want to enter a provider in ioBroker, you can control the assistant from outside.
Admin provides a built-in MCP server for this; MCP is the interface through which an AI client
uses the tools of an application.

In the dialog _Use without API key (external MCP client)_ there are three
steps:

1. **Provide the MCP server.** Admin has a built-in one, so nothing needs to be installed for it. Alternatively, there is the adapter `iobroker.mcp`, ideally as a web extension of a web instance.
2. **Enter the server in your own client**, for example in Claude Desktop, Codex
   or Gemini CLI. The dialog shows the address in the form
   `http(s)://<host>:<port>/mcp`; it can be copied there.
3. **Adopt the system prompt.** The same dialog shows the text with which the
   built-in assistant works. Anyone who uses it as an instruction in their client
   gets the same behavior.

How the paths to the server look, in your own network, via remote access or
directly from the internet, is described under [AI access (MCP)](/docs/admin/mcp.md).

## What goes outside

The assistant works with what is in the installation: objects, states and logs
are passed to the selected provider for processing. This is also stated
in the dialog. If you do not want that, operate a model in your own network
or leave the assistant off.

## Further

- [System settings](/docs/admin/settings.md)
- [adapter](/docs/admin/adapter.md)