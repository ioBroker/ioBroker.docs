---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/faq/_010_general/030_raspberry_pi_4_or_5.md
title: no title
hash: jccFTiDmv948vuqdm7we9Ioi5lHkx1oO4HqDN/93KZ4=
---
## Raspberry Pi 4 or 5? How much RAM?

Both are suitable. If you are buying new, take the **Raspberry Pi 5**: it offers significantly
more performance. A ready-made ioBroker image is available for both on the
[Installation](/installation) page. An existing **Raspberry Pi 4** with at least
4 GB remains entirely sufficient for a normal house.

| installation                                | Recommendation                |
| ------------------------------------------- | ----------------------------- |
| Getting started, a handful of adapters      | Raspberry Pi 4 or 5 with 4 GB |
| Many adapters, several visualizations       | Raspberry Pi 5 with 8 GB      |
| Database such as InfluxDB, Grafana, cameras | Mini PC with 8 GB or more     |

Two other things are more important than the model:

- **An SSD instead of the SD card.** ioBroker writes constantly, and SD cards
  do not hold up to that over the long term. Pi 4 and Pi 5 boot from an SSD.
- **The original power supply.** A weak power supply causes errors that look like
  software bugs.

?> Moving to more powerful hardware later is easy: create a backup, then restore it
on the new device. So there is no point in buying too big out of caution.
More on this under [Hardware](/docs/install/hardware.md).