---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
---
# Calculator Configuration

_Part of the [ioBroker.tibberlink documentation](/#/adapters/tibberlink)._

The Calculator adds price-based automation on top of the Tibber connection. Each channel is linked to one home and can switch one or two output states from current and upcoming prices (today and, once published, tomorrow).

- Channels are switched on or off with the `Active` state. Other inputs such as `TriggerPrice` or `AmountHours` can also be written from outside the adapter.
- Channel states sit next to the home states and are named by channel number. The name entered in the admin screen is shown there to help identify the channel.  
  <img src="calculatorStates.png" width="938" alt="Calculator States">
- Choose a type in the settings. Available types: **best cost**, **best single hours**, **best hours block**, **best percentage**, **smart battery buffer**, and a Limited Time Frame (LTF) variant of each.
- Select the output state(s) in the settings tab, for example `0_userdata.0.example_state`. If none is selected, the adapter creates an internal state in the channel folder.
- The values written to the output are set in "value YES" and "value NO" (boolean, number or text). The calculator is re-evaluated on every 15-minute price slot. An output is only written when its value changes or the last command was not confirmed by the device. If a device needs the command again on every run (keep-alive), enable **Resend outputs on every run** in the calculator settings.

## Outputs

- **Best cost:** Uses `TriggerPrice`. Writes YES in each 15-minute slot whose current Tibber energy cost is below that price.
- **Best single hours:** Writes YES during the cheapest slots. The length is set in `AmountHours` (hours, resolution 0.25 = 15 minutes).  
  Optionally enable **Include price ties at the boundary** in the channel settings: after selecting `AmountHours` slots, all following slots that share the same price as the last selected (boundary) slot are switched ON as well. This covers a whole price plateau — for example all 0-cent quarter-hours — instead of cutting it off at the configured amount. Disabled by default, so existing channels keep their exact `AmountHours` behaviour.
- **Best hours block:** Writes YES during the cheapest contiguous block whose length is set in `AmountHours`. The average total cost of that block is written to `AverageTotalCost`. Start and end are written to `BlockStartFullHour` / `BlockEndFullHour` (hour labels such as `"14"` or `"-"`) and to `BlockStart` / `BlockEnd` (date-time).
- **Best percentage:** Writes YES in the cheapest slot and in any other slot whose price is within the range set in `Percentage`.
- **Smart Battery Buffer:**
    - `EfficiencyLoss` is the battery round-trip loss as a value from 0 to 1 (not a percentage). `0.25` means 25% loss. Values outside 0…1 are clamped and a warning is logged.
    - `AmountHours` is an **upper limit** for charging time, rounded to quarter hours — not a guaranteed number of hours. Only slots that are cheap enough relative to the expensive slots, after `EfficiencyLoss`, are selected.
    - Cheap slots: charging ON (value YES), feed into the home OFF (value 2 NO).
    - Expensive slots above the dynamic threshold: charging OFF (value NO), feed ON (value 2 YES).
    - All other slots: both outputs OFF.
- **LTF types** (`… LTF`, including **smart battery buffer LTF**): Same logic as the matching standard type, but only inside the window given by `StartTime` and `StopTime`. After `StopTime` the channel deactivates itself. The window can span two calendar days; Tibber prices cover at most about 48 hours. Both states need an ISO-8601 date-time with timezone offset, e.g. `2024-12-24T18:00:00.000+01:00`. `RepeatDays` (default 0) repeats the window: if it is a positive integer, `StartTime` and `StopTime` are shifted by that many days after `StopTime` is reached. Use `1` for a daily repeat.

## Hints

### Inverse usage

To get peak hours instead of cheap hours, invert the YES/NO values (and, for best single hours, the hour count):

<img src="calculatorStatesInverse.png" width="938" alt="Calculator States Inverse">

Swapping true ↔ false gives a true at low cost on the first channel and a true at high cost on the second (names are examples). For peak single hours, also change the hour count: 5 cheap hours become `24 - 5 = 19`, so you get true during the 5 peak hours.

### LTF time scope

Calculation uses "today" plus "tomorrow" once those prices are published (usually around 13:00, first fetched shortly after 13:01). The window is then up to 48 hours, often around 35 hours just after the update. Results can change at that moment when tomorrow's prices arrive. To watch this on a "standard" channel, you can use an LTF that spans several years (useful especially for "best single hours LTF").