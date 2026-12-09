---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
---
# Graph Output Configuration

_Part of the [ioBroker.tibberlink documentation](/#/adapters/tibberlink)._

The adapter can visualize price trends and calculator results. The built-in path is a JSON template rendered by the [FlexCharts](https://github.com/MyHomeMyData/ioBroker.flexcharts) adapter. Calculator channels also write `OutputJSON` (and `OutputJSON2` for smart battery buffer) with the planned on/off schedule, which you can use in your own scripts or visualizations.

## FlexCharts with a JSON template

Install the FlexCharts adapter separately. TibberLink writes the rendered template to `Homes.<homeId>.PricesTotal.jsonFlexCharts`:

<img src="jsonFlexChartsState.png" width="938" alt="jsonFlexCharts State">

Open it in FlexCharts, for example:

```
http://[YOUR IP of FLEXCHARTS]:8082/flexcharts/echarts.html?source=state&id=tibberlink.0.Homes.[TIBBER-HOME-ID].PricesTotal.jsonFlexCharts
```

To refresh automatically via SSE, add `&sse=30` (FlexCharts 0.7.0 or later). See the [FlexCharts documentation](https://github.com/MyHomeMyData/ioBroker.flexcharts) for details.

The template is edited in the adapter's Graph settings (JSON5: comments and trailing commas are allowed). Sample templates: [TemplateFlexChart01.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md), [TemplateFlexChart02.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md).

Only these placeholders are replaced at runtime:

- `%%seriesData%%` — time-series price data
- `%%CalcChannelsData%%` — mark areas for calculator channels that have graph output enabled

Everything else is [Apache ECharts](https://echarts.apache.org/examples/en/index.html) configuration. To inspect the raw data without a full template, use `%%seriesData%%\n\n%%CalcChannelsData%%`.

Optional **past** and **future hours cut-off** settings (defaults: 24 past, 36 future) limit the time range shown in the graph.

## FlexCharts with custom JavaScript

For more than one chart or a fully custom layout, combine FlexCharts with the JavaScript adapter. See the [FlexCharts discussion](https://github.com/MyHomeMyData/ioBroker.flexcharts/discussions/67).