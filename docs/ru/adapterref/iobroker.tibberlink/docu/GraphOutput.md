---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tibberlink/docu/GraphOutput.md
title: Настройка вывода графика
hash: LxrjfpdejFhQW5yg6HW6V2g21AU0MvQMI9YTinYGHvo=
---
# Настройка вывода графика

_Часть [документации ioBroker.tibberlink](/#/adapters/tibberlink) ._

Адаптер может визуализировать тренды цен и результаты калькулятора. Встроенный путь — это JSON-шаблон, который отрисовывается адаптером [FlexCharts](https://github.com/MyHomeMyData/ioBroker.flexcharts). Каналы калькулятора также записывают `OutputJSON` (и `OutputJSON2` для умного буфера аккумулятора) с запланированным расписанием включения и выключения, которое вы можете использовать в своих скриптах или визуализациях.

## FlexCharts с JSON-шаблоном

Установите адаптер FlexCharts отдельно. TibberLink записывает отрисованный шаблон в `Homes.<homeId>.PricesTotal.jsonFlexCharts`:

<img src="jsonFlexChartsState.png" width="938" alt="jsonFlexCharts State">

Откройте его в FlexCharts, например:

```
http://[YOUR IP of FLEXCHARTS]:8082/flexcharts/echarts.html?source=state&id=tibberlink.0.Homes.[TIBBER-HOME-ID].PricesTotal.jsonFlexCharts
```

Чтобы обновлять данные автоматически через SSE, добавьте `&sse=30` (FlexCharts 0.7.0 или новее). Подробности см. в [документации FlexCharts](https://github.com/MyHomeMyData/ioBroker.flexcharts).

Шаблон редактируется в настройках графика адаптера (JSON5: комментарии и завершающие запятые допускаются). Примеры шаблонов: [TemplateFlexChart01.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md), [TemplateFlexChart02.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md).

Во время работы заменяются только следующие заполнители:

- `%%seriesData%%` — данные о ценах в виде временного ряда
- `%%CalcChannelsData%%` — выделенные области для каналов калькулятора, у которых включен вывод на график

Всё остальное — это конфигурация [Apache ECharts](https://echarts.apache.org/examples/en/index.html). Чтобы просмотреть необработанные данные без полного шаблона, используйте `%%seriesData%%\n\n%%CalcChannelsData%%`.

Необязательные настройки **отсечки по прошедшим** и **будущим часам** (по умолчанию: 24 прошедших, 36 будущих) ограничивают временной диапазон, отображаемый на графике.

## FlexCharts с пользовательским JavaScript

Если нужно несколько графиков или полностью настраиваемый макет, комбинируйте FlexCharts с адаптером JavaScript. См. [обсуждение FlexCharts](https://github.com/MyHomeMyData/ioBroker.flexcharts/discussions/67).