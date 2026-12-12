---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/faq/_020_installation/060_move_to_new_hardware.md
title: no title
hash: jOUsNSNjQVlGsQ9qNc99eVgIFIFuZSdfg1Tv+7c7UF8=
---
## How do I move to new hardware?

A move is not a reinstallation. The complete installation is carried over with a backup, including all adapters, settings, scripts and visualisations.

1. **Create a backup on the old system**, either with the adapter BackItUp or on the console with `iobroker backup`.
2. **Back up measured values and Zigbee separately.** The ioBroker backup does not contain the data of History, InfluxDB or SQL, nor the Zigbee database. BackItUp saves them as separate backups if they are enabled there.
3. **On the new device**, install the operating system and ioBroker fresh.
4. **Restore the backup**, as described under [Restore](/docs/tutorial/restore.md).
5. **Wait.** ioBroker then reinstalls all adapters. Depending on the scope, this takes up to two or three hours; during this time, do not touch anything.

!> When restoring to a **different** device, leave the option "Start all adapters after restore" in BackItUp switched off. Often addresses still need to be adjusted beforehand, for example that of a Zigbee stick or another server.

If the new device has a different address, the admin is also found there: `http://<neue Adresse>:8081`.