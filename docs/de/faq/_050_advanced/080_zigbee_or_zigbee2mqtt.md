## Zigbee-Adapter oder Zigbee2MQTT?

Beide binden Zigbee-Geräte in ioBroker ein. Der Unterschied liegt darin, wo das
Zigbee-Netz läuft.

| | [zigbee](/adapters/zigbee) | [zigbee2mqtt](/adapters/zigbee2mqtt) |
| --- | --- | --- |
| Wo läuft das Zigbee-Netz? | Im Adapter selbst, der Zigbee-Stick hängt am ioBroker-Rechner | In einer eigenen Zigbee2MQTT-Installation, der Adapter verbindet sich damit |
| Zusätzliche Software | keine | Zigbee2MQTT, oft in Docker oder auf einem eigenen Gerät |
| Geräte anlernen | im Admin von ioBroker | in der Oberfläche von Zigbee2MQTT, starten lässt es sich auch aus ioBroker |

**Der zigbee-Adapter** ist der einfachere Weg: installieren, Stick auswählen,
Geräte anlernen. Alles bleibt in ioBroker.

**zigbee2mqtt** lohnt sich, wenn Zigbee2MQTT schon läuft oder wenn das
Zigbee-Netz unabhängig von ioBroker laufen soll, etwa auf einem eigenen Gerät
näher an den Geräten.

?> Vor dem Kauf eines Geräts lohnt sich ein Blick in die Liste der
unterstützten Geräte des jeweiligen Adapters.
