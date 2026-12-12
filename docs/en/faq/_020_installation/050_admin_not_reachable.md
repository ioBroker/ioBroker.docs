---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/faq/_020_installation/050_admin_not_reachable.md
title: no title
hash: bHCkLhYm8hhp9WgejiW96h3oc4Z7g8or8LcvKDlAGKQ=
---
## I can't find ioBroker on the network

The admin interface is reachable in the browser at `http://<Adresse>:8081`. If that doesn't work, follow this order.

**1. Find the address.** The easiest way is through the router: it lists all devices on the home network with their addresses. On a Fritz!Box, look under _Home Network_ → _Network_. If you are logged in on the device itself, you can get the address with

```bash
hostname -I
```

On a Fritz!Box, the device name often works instead of the address, for example `http://<Gerätename>.fritz.box:8081`.

**2. Enter the address exactly like this.** With `http://`, not `https://`, and with `:8081` at the end. Some browsers add `https` on their own.

**3. Check whether ioBroker is running.** On the device:

```bash
iobroker status
```

If it isn't running, start it with `iobroker start`. If it still won't start, the [Installation Fixer](/docs/trouble/install_fixer.md) can help.

**4. The firewall.** If a firewall is active on the device, port 8081 must be allowed. On Windows, the ioBroker installer sets this up.

?> To keep the address from changing, assign the device a fixed address in the router. On a Fritz!Box, the option is called "Always assign the same IPv4 address to this network device".