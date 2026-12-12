---
title: Introduction
lastChanged: 11.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/README.md
hash: X+/F8FZcLPQk2irXGmQ5vGi+eDeprYa6zVLaQnWWBmk=
---
# Cloud services and apps

ioBroker runs on your own network, and that's the normal setup: the data stays within your home, and everything continues to work without internet access. However, your own network isn't sufficient for three things:

- **Access from anywhere** without opening a port in the router.
- **Voice assistants**, because Alexa and Google Home send their requests over the internet. A voice assistant of your own that works without a cloud is described under [Sprachassistent](/docs/cloud/voice.md).
- **External services** that are supposed to report something to ioBroker, such as a webhook.

That's what the ioBroker cloud is for. The crucial point is that the connection is established **from the inside out** . Your router remains closed, no port forwarding needs to be configured, and your installation is not accessible from the internet.

?> There is also a way to access your system on the go without using the cloud: a VPN into your own home network, for example with the Fritz!Box. See [How do I reach ioBroker via a VPN?](/docs/faq/_050_cloud.md)

<img src="media/cloud-weg.webp" width="900" alt="ioBroker baut die Verbindung zur Cloud von innen nach außen auf" />

_The connection goes from the inside out. Alexa, Google Home, and your phone communicate with the cloud, not with your router._

## The adapters

There are two of them, and they share the tasks:

| adapter   | For what                                                       |
| --------- | -------------------------------------------------------------- |
| **cloud** | **Remote access** : access your own interface while on the go. |
| **IoT**   | **Voice assistants** , **services** and **MCP access** .       |

Those who want both can operate both side by side. This isn't a transition or duplication; the adapters do different things.

?> The **MCP access** is new. It lets AI assistants reach your own system. It runs through the iot adapter, requires an account on [ioBroker.pro](https://iobroker.pro) and is part of the scope of the [assistant license](/docs/licenses/cloud.md). How to connect an AI client is described under [AI access (MCP)](/docs/admin/mcp.md).

Both require an account. For free remote access, an account at [ioBroker.net](https://iobroker.net) is sufficient; for extended remote access and the wizards, an account at [ioBroker.pro](https://iobroker.pro) is needed. The differences between the two are explained under [Access Licenses](/docs/licenses/cloud.md) .

## The pages in this chapter

| Page                                                | Contents                                                                                                                  |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [IoT](/docs/cloud/iot.md)                           | Create an account, set up the IoT adapter, and check the connection. This is the starting point for wizards and services. |
| [Visualizations](/docs/cloud/viz.md)                | Access your own interface while on the go.                                                                                |
| [editors](/docs/cloud/editor.md)                    | Give other people access to the account.                                                                                  |
| [Services](/docs/cloud/services.md)                 | Send values to ioBroker or trigger commands via an address.                                                               |
| [Alexa Smart Home Skill](/docs/cloud/alexasmart.md) | Switch devices using the usual commands.                                                                                  |
| [Alexa Custom Skill](/docs/cloud/alexacustom.md)    | Custom voice commands and status queries.                                                                                 |
| [App](/docs/cloud/app.md)                           | The official app for phone and tablet.                                                                                    |

For voice control and custom-built interfaces to function, rooms and functions must be defined. Without these [categories](/docs/basics/enums.md) , neither Alexa nor a visualization adapter will know what is meant.

Before external access is set up: the user `admin` Enter a password and enable [login](/docs/config/login.md) .