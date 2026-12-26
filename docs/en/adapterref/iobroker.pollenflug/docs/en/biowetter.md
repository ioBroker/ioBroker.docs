---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
---
# Biowetter

The adapter can also read the official DWD biowetter forecast:
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
This is enabled by default and can be switched off in the adapter configuration.
Switching it off removes the biowetter objects.

DWD publishes eleven zones, A to K. These zones are independent of the pollen region.

| Zone | Area |
| --- | --- |
| A | Schleswig-Holstein, Hamburg, northern Lower Saxony, Bremen |
| B | Mecklenburg-Vorpommern |
| C | Southwestern Lower Saxony, North Rhine-Westphalia |
| D | Eastern and southern Lower Saxony |
| E | Berlin, Brandenburg and northern Saxony-Anhalt |
| F | Hesse, Rhineland-Palatinate, Saarland |
| G | Southern Saxony-Anhalt, Thuringia, Saxony |
| H | Baden |
| I | Württemberg, Franconia without eastern Upper Franconia |
| J | Lower Bavaria, Upper Palatinate, eastern Upper Franconia |
| K | Swabia, Upper Bavaria |

Periods: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`, `dayafter_to_morning`, `dayafter_to_afternoon`.

Examples:

* `pollenflug.0.biowetter#K.today_afternoon.asthma` contains the DWD text
* `pollenflug.0.biowetter#K.today_afternoon.asthma_index` contains 0 none or positive, 1 low, 2 moderate, 3 high, -1 unknown
* `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` contains the recommendation

![Biowetter objects](../iobroker-pollenflug-biowetter.png)

The adapter also provides the web components `iob-pollenflug-overview` and `iob-biowetter-overview` for AURA, vis, vis-2 and other hosts.
The biowetter overview shows the seven main effects and every recommendation except `keine`.
Sub-effects stay available as states.
AURA can fit the widget height to the content (`size.autoHeight` in the manifest). The components then use their natural height and hide the inner title, because AURA already draws the widget title.
The region and zone lists are static `select` fields, because vis 1.6.2 renders `selectSendTo` and `autocompleteSendTo` as a text field.
After start, the adapter narrows the pollen region list to the regions this instance loaded.
If the adapter loads only one federal state, a missing region or zone shows a hint.

![vis-2 overview widgets](../iobroker-pollenflug-vis2.png)

![AURA overview widgets](../iobroker-pollenflug-aura.png)

Source: Deutscher Wetterdienst