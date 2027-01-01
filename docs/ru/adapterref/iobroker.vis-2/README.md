---
chapters: {"pages":{"en/adapterref/iobroker.vis-2/README.md":{"title":{"en":"Next generation visualization for ioBroker: vis-2"},"content":"en/adapterref/iobroker.vis-2/README.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md":{"title":{"en":"Standard widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md":{"title":{"en":"jQui widgets - jQuery UI widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vis-2/README.md
title: Визуализация нового поколения для ioBroker: vis-2
hash: TaVL1Ok+Jn+/auEIyX0ygQEoVaje4qChysh4DqAJI5I=
---
![Логотип](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/admin/vis-2.png)

![Количество установок](https://iobroker.live/badges/vis-2-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.vis-2.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.vis-2.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2.png?downloads=true)

# Визуализация нового поколения для ioBroker: vis-2

Визуализация веб-контента для платформы ioBroker.

## Обзор

- [Требования к лицензированию](#license-requirements)
- [Установка и документация](#installation--documentation)
- [Связывание объектов](#bindings-of-objects)
- [Фильтры](#filters)
- [Интерфейс управления](#control-interface)
- [Вид по умолчанию](#default-view)
- [Навигация](#navigation)
- [Система разрешений](#permissions-system)
- [Настройки](#settings)
- [SVG и текущий цвет](#svg-and-currentcolor)
- [SVG-изображение с состояниями](#svg-picture-with-states)

## Требования к лицензированию

Для использования этого адаптера в `ioBroker` Вам необходимо принять условия лицензии на исходный код адаптера. Исходный код этого адаптера распространяется под лицензией CC BY-NC.

Кроме того, для использования адаптера вам потребуется лицензия. Следующие варианты лицензий доступны по адресу <https://iobroker.net/www/pricing>

- **Лицензия сообщества: Бесплатно для частного использования!** : Получите бесплатную лицензию, зарегистрировав учетную запись на <https://iobroker.net> . Проверка лицензии выполняется онлайн на сервере лицензий ioBroker при запуске адаптера vis-2, поэтому в этот момент требуется подключение к интернету!
- **Автономная лицензия для частного использования** : За небольшую плату за поддержку вы можете избавиться от необходимости проверки лицензии онлайн при запуске адаптера. **Только для частного использования!**
- **Коммерческая лицензия** : Эта лицензия предназначена для использования Vis в коммерческих целях или продажи Vis в составе пакетов ioBroker вашим клиентам. Проверка лицензии также не требует подключения к интернету.

## Установка и документация

![Демонстрационный интерфейс](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/user0.png)
![Демонстрационный интерфейс](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/user7.png)

### Виджеты

- [Стандартные виджеты](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md) — элементы оформления дома, например, карточки для страницы с разделами (`relative`) и в качестве маркеров для плана этажа (`absolute`), с фотографией каждого из них.
- [Виджеты jQui](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md) — виджеты, перешедшие из vis-1.

## Связывание объектов

Обычно большинство виджетов имеют атрибут ObjectID, и этот атрибут может быть связан с каким-либо значением идентификатора объекта. Но есть и другой способ привязать _любой_ атрибут виджета к определенному ObjectID.

Просто запишите в атрибут `{object.id}` например `{hm-rpc.0.OEQ1880105.4.ACTUAL_TEMPERATURE}` и оно будет привязано к значению этого объекта. При использовании специального формата можно даже выполнять с ним простые операции, например, умножение или форматирование.

Атрибуты CSS представления можно привязать аналогичным образом, например, цвет фона представления. `{a:javascript.0.alarm;a ? 'red' : 'green'}`.

Например, чтобы вычислить гипотенузу треугольника:

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(h*h + w*w))}` будет интерпретировано как функция:

```js
value = await (async function () {
    var h = (await getState('javascript.0.myCustom.height')).val;
    var w = (await getState('javascript.0.myCustom.width')).val;
    return Math.max(20, Math.sqrt(h * h + w * w));
})();
```

или

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;h*w}` просто умножит высоту на ширину.

Вы можете использовать _любые_ функции JavaScript (браузера). Аргументы должны быть обозначены двоеточием (':'), в противном случае они будут интерпретированы как формула.

Будьте внимательны к типам. Все они определены как строки. Чтобы убедиться, что значение будет обрабатываться как число, используйте функцию parseFloat.

Таким образом, наш расчет гипотенузы будет выглядеть следующим образом:

```
{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(Math.pow(parseFloat(h), 2) + Math.pow(parseFloat(w), 2)))}
```

### Устаревший формат

Паттен имеет следующий формат:

```
{objectID;operation1;operation2;...}
```

Поддерживаются следующие операции:

- `*` - умножение. Аргумент должен быть заключен в скобки, например, "\*(4)". В этом примере мы умножаем значение на 4.
- `+` - добавить. Аргумент должен быть заключен в скобки, например, "+(4.5)". В этом примере мы добавляем к значению 4.5.
- `-` - вычесть. Аргумент должен быть заключен в скобки, например, "-(-674.5)". В этом примере мы вычитаем из значения -674.5.
- `/` - деление. Аргумент должен быть заключен в скобки, например, "/(0.5)". В этом примере мы делим значение на 0.5.
- `%` - по модулю. Аргумент должен быть в скобках, например, "%(5)". В этом примере мы берем по модулю 5.
- `round` - округлить значение.
- `round(N)` - округлить значение на N знаков после запятой, например, 34.678;round(1) => 34.7
- `hex` - Преобразовать значение в шестнадцатеричное. Все буквы строчные.
- `hex2` - Преобразовать значение в шестнадцатеричное. Все буквы строчные. Если значение меньше 16, то будет добавлен ведущий ноль.
- `HEX` - то же самое, что и шестнадцатеричный код, но в верхнем регистре.
- `HEX2` - то же самое, что и hex2, но в верхнем регистре.
- `date` - Форматирует дату в соответствии с заданным форматом. Формат тот же, что и в [iobroker.javascript.](https://github.com/iobroker/iobroker.javascript/blob/master/README.md#formatdate)
- `min(N)` - Если значение меньше N, берём N, в противном случае значение
- `max(M)` - Если значение больше M, берём M, в противном случае — значение
- `sqrt` - квадратный корень
- `pow(n)` - степень Н.
- `pow` - степень двойки.
- `floor` - Math.floor
- `ceil` - Math.ceil
- `json` - операция для получения свойств JSON или объекта. Например, `{id;json(common.name.en)}`
- `random(R)` - Math.random() \* R, или просто Math.random(), если аргумента нет.
- `formatValue(decimals)` - отформатируйте значение в соответствии с системными настройками и используйте десятичные знаки.
- `date(format)` - Форматирование значения как даты. Формат: "ГГГГ-ММ-ДД чч:мм:сс.сс."
- `momentDate(format, useTodayOrYesterday)` — Форматирование значения как даты с использованием Moment.js. [Допустимые форматы должны быть введены в соответствии с библиотекой moment.js](https://momentjs.com/docs/#/displaying/format/) . `useTodayOrYesterday=true` тот `moment.js` формат `ddd` /`dddd` перезаписываются данными за сегодняшний день / вчерашний день
- `array(element1,element2[,element3,element4])`- возвращает элемент по индексу. Например: `{id.ack;array(ack is false,ack is true)}` Логическое значение принимает второй элемент, когда оно истинно, и первый, когда оно ложно, поэтому `{id;array(off,on)}` работает на выключателе
- `states` - текст значения в `common.states` объекта, например `{hm-rpc.0.ABC.STATE;states}` вместо этого отображается "Открыто". `1` Значение, отсутствующее в списке, остаётся без изменений; `states(unknown)` Вместо этого отображается текст в скобках. Текст на нескольких языках отображается на языке vis. Объект считывается один раз при первом отображении привязки, до этого момента привязка отображает простое значение. Только в этом формате: в формате с переменными (`{v:id;...}` Формула написана на JavaScript, который ничего не знает о... `common.states`

Этот шаблон можно использовать в любом тексте, например:

```
My calculations with {objectID1;operation1;operation2;...} are {objectID2;operation3;operation4;...}
```

или расчеты цвета:

```
#{objectRed;/(100);*(255);HEX2}{objectGreen;HEX2}{objectBlue;HEX2}
```

Чтобы отобразить метку времени объекта, напишите `.ts` или `.lc` (для последнего изменения) в конце идентификатора объекта, например:

```
Last change: {objectRed.lc;date(hh:mm)}
```

### Специальные переплеты

Существует ряд различных внутренних привязок для предоставления дополнительной информации в представлениях:

- `username` - отображает авторизованного пользователя
- `view` - название фактического вида
- `wname` - название виджета
- `widget` — это объект, содержащий все данные виджета. Может использоваться только в части JavaScript, например: `{a:a;widget.data.name}`
- `widgetOid` - Используйте OID виджета для присвоения значения виджету в разделе присвоения, например: `{t:widgetOid.val;t}`
- `wid` - название фактического виджета
- `language` - может быть `de`, `en` или `ru`.
- `instance` - экземпляр браузера
- `login` - требуется ли авторизация (например, чтобы показать/скрыть кнопку выхода).
- `local_*` - если название штата начинается с `local_` Это не будет передано в ioBroker, но все виджеты обновятся, в зависимости от этого состояния. (Локальная переменная для текущей сессии браузера)

Примечание: для использования символа ":" в вычислениях (например, в строковых формулах) используйте вместо него "::".

**Помните** , что определения стилей будут интерпретироваться как привязки, поэтому используйте `{{style: value}}` или просто

```
{
	style: value
}
```

для этого.

## Фильтры

Чтобы отобразить все виджеты на одном экране, можно использовать фильтры для уменьшения количества виджетов, одновременно отображаемых на экране.

Каждый виджет имеет поле `filter` Если вы зададите ему какое-либо значение, например... `light`, поэтому вы можете использовать другие виджеты. `(bars - filters, filter - dropdown)` для управления тем, какой фильтр фактически активен.

Записи `filter - dropdown` Виджеты (как кнопки, так и выпадающие списки) имеют CSS-класс. `vis-filter-item` а также текущие активные записи дополнительно. `vis-filter-item-active` Таким образом, их можно будет стилизовать в CSS проекта, например:

```css
/* buttons (horizontal / vertical) */
.vis-filter-item-active {
    background-color: #ff0000;
}

/* entries of the dropdown */
.vis-filter-item-active.Mui-selected {
    background-color: #ff0000;
}
```

Необходимо соблюдать два правила, поскольку активный элемент выпадающего списка дополнительно имеет класс. `Mui-selected`, и его собственный цвет фона более конкретен, чем `.vis-filter-item-active` один.

Пожалуйста, обрати внимание:

- Если для элемента в самом виджете задан цвет, он записывается как встроенный стиль и не может быть переопределен другим цветом. `color` Свойства из CSS проекта. Оставьте поле цвета пустым, если хотите задать цвет через CSS.
- Элементы выпадающего списка отображаются вне виджета (во всплывающем окне на уровне страницы), поэтому к ним можно обращаться только глобально, а не с помощью селектора для отдельного виджета, например, так: `#w00001 .vis-filter-item-active` Кнопки являются частью виджета и могут быть адресованы таким образом.

## Интерфейс управления

Vis создает 3 переменные:

- `control.instance` — Здесь следует указать экземпляр браузера или `FFFFFFFF` если каждый браузер должен контролироваться.
- `control.data` - Параметр для команды. См. описание конкретной команды.
- `control.command` - Название команды. Запишите в эту переменную имя команды, запускающей выполнение команды. Это означает, что перед выполнением команды необходимо подготовить "экземпляр" и "данные", содержащие необходимые данные.

Команды:

- `alert` - Отобразить всплывающее окно в vis-2. Файл "control.data" имеет следующий формат: "message;title;jquery-icon". Title и jquery-icon являются необязательными. Названия значков можно найти [здесь](http://jqueryui.com/themeroller/) . Чтобы отобразить значок "ui-icon-info", напишите `Message;;info`.
- `changeView` — Переключитесь на нужный режим просмотра. Файл "control.data" должен содержать имя режима просмотра. Вы также можете указать имя проекта. `project/view` Проект по умолчанию —`main`.
- `refresh` - Перезагрузить vis-2, например, после изменения проекта, чтобы он перезагружался во всех браузерах.
- `reload` — то же самое, что и обновление.
- `dialog` — Отобразить диалоговое окно. Диалоговое окно должно отображаться. Один из вариантов:

  - `static    - HTML    - Dialog`,
  - `static    - Icon    - Dialog`,
  - `container - HTML    - view in jqui Dialog`,
  - `container - ext cmd - view in jqui Dialog`,
  - `container - Icon    - view in jqui Dialog`,
  - `container - Button  - view in jqui Dialog`.

  `control.data` должен содержать идентификатор виджета диалога, например: `w00056`.
- `dialogClose`
- `popup`- открывает новое окно браузера. Ссылка должна быть указана в `control.data` например, <http://google.com>
- `playSound` - Воспроизвести звуковой файл. Ссылка на файл указана в `control.data` Например, <http://www.modular-planet.de/fx/marsians/Marsiansrev.mp3> . Вы можете загрузить свой собственный файл в Vis-2 и воспроизвести его, как, например, `/vis-2.0/main/img/myFile.mp3` **Важно** : браузер не сможет воспроизводить аудио, пока пользователь не кликнет хотя бы один раз на странице. Это политика безопасности браузера. Подробнее можно прочитать [здесь](https://github.com/Hugo22O/chrome-autoplay) .

Если пользователь изменит представление или в начале, переменные будут заполнены компонентом vis-2.

- `control.instance`: экземпляр браузера и `ack=true`
- `control.data`: название проекта и представления в форме `project/view` например `main/view` (и `ack=true`)
- `control.command`: `changedView` и `ack=true`

Вы можете записать строку JSON или объект в `control.command` как `{instance: 'AABBCCDD', command: 'cmd', data: 'ddd'}` В этом случае экземпляр и данные будут взяты из JSON-объекта.

Пример использования JavaScript-адаптера:

```js
setState('vis-2.0.control.command', JSON.stringify({ instance: '*', command: 'refresh', data: '' }));
```

Передайте объект в виде строки JSON: `setState()` JavaScript-адаптер принимает объект без `val` для самого государства, а не из-за его ценности, и приказ так и не поступает.

Если вы записываете JSON в виде строки, убедитесь, что она поддается разбору, например: `{"instance": "*", "command": "refresh", "data": ""}` обратите внимание на `"`.

Агент искусственного интеллекта (например, pi-agent или сервер MCP с `send_to`) узнает обо всем этом из самого vis-2: из сообщения `help` (`sendTo('vis-2.0', 'help', {}, answer => …)` ответы `{help, commands}` - этот интерфейс содержит данные каждой команды, проекты с их представлениями и диалогами, а также браузеры, которые сообщали о своих представлениях с момента запуска экземпляра, с указанием их идентификаторов.

## Вид по умолчанию

Для каждого элемента можно задать желаемое разрешение (Меню => Инструменты => Разрешение). В режиме редактирования это всего лишь визуальная рамка, показывающая размер экрана на конкретном устройстве. В режиме реального времени она не будет видна, и все виджеты за пределами рамки будут отображаться.

Кроме того, вы можете указать, должен ли этот вид использоваться по умолчанию для данного разрешения.

Поэтому каждый раз, когда `index.html` (без `#viewName` Если вызывается функция, будет открыт наиболее подходящий для данного разрешения вариант просмотра. Если флаг _"Default"_ установлен только для одного варианта просмотра, то этот вариант будет открыт независимо от разрешения или ориентации экрана.

Например, вы можете создать два режима просмотра: «Альбомная ориентация — Мобильная версия» и «Портативная ориентация — Мобильная версия», и эти два режима будут автоматически переключаться при изменении ориентации или размера экрана.

Вспомогательный виджет "Основные параметры - Разрешение экрана" отображает фактическое разрешение экрана и наиболее подходящий вариант отображения по умолчанию для этого разрешения.

## Навигация

Каждый виджет, ведущий к представлению — это `Go to view` опция виджетов jQui, `basic - HTML navigation` … - получает CSS-класс `vis-nav-active` при условии, что отображаемое представление совпадает с тем, на которое указывает указатель. Таким образом, элемент текущего представления может быть выделен в CSS проекта:

```css
.vis-nav-active button {
    border: 1px solid #0d72b8;
}
```

## Система разрешений

### Проект

В диалоговом окне управления проектом можно выполнить настройку. `read` и `write` права доступа для каждого пользователя ioBroker.

Он `read` Этот флаг означает, что проект доступен данному пользователю в среде выполнения. `write` Этот флаг означает, что проект доступен для данного пользователя в режиме редактирования.

При создании нового пользователя через адаптер ioBroker Admin по умолчанию ему будут предоставлены оба разрешения.

### Вид

Вы также можете указать, к каким представлениям пользователю разрешен доступ в режиме выполнения и в режиме редактирования. Если одно из прав доступа не предоставлено на уровне проекта, указание его на уровне представления не имеет никакого эффекта, поскольку проект в целом будет недоступен.

Обратите внимание, что при попытке доступа к представлению, к которому у текущего пользователя нет прав, он увидит панель выбора проекта.

### Виджет

Если у пользователя нет `read` Если у пользователя нет необходимых разрешений, виджет не будет отображаться во время выполнения. `write` Из-за ограничений по правам доступа виджет не будет отображаться в режиме редактирования.

## Настройки

### Перезагрузить, если сон длится дольше

Когда экран планшета выключается, браузер останавливает отображение страницы. После включения страница обрабатывает все пропущенные изменения состояния и работает медленно в течение многих секунд. При использовании параметра "Перезагрузить, если время ожидания превышает (секунд)" в настройках проекта среда выполнения перезагружается после истечения этого времени ожидания и считывает состояния только один раз. Страница, работающая в фоновом режиме, также считается спящей с момента её повторного отображения.

Время составляет не менее 30 секунд; пустое значение или 0 означает «никогда», что является значением по умолчанию. Программа ожидает ответа от сервера перед перезагрузкой, чтобы устройство, у которого еще не восстановилось Wi-Fi-соединение, не отображалось на странице с ошибкой. Редактор никогда не перезагружается самостоятельно.

### Вернуться к виду без ввода данных

В настройках проекта, в разделе «Возврат к виду без ввода», можно выбрать вид и количество секунд. Когда никто не использовал среду выполнения в течение этого времени, она снова открывается — например, панель на стене автоматически возвращается на свою начальную страницу. Каждое нажатие клавиши, щелчок, касание или поворот колесика мыши запускают отсчет времени заново; простое перемещение мыши этого не делает.

Это происходит только во время выполнения программы, а не в редакторе.

### Темный экран повторного подключения

Иногда (ночью) требуется темный экран загрузки. С помощью этой опции вы можете его настроить.

Обратите внимание, что эти настройки действительны только для повторного подключения, а не для первого подключения.

![Темный](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/dark_screen.png)

## SVG и текущий цвет

Ключевое слово currentColor в CSS позволяет элементам наследовать текущий цвет текста от родительского элемента. Это может быть особенно полезно в SVG (масштабируемой векторной графике), поскольку обеспечивает более динамичное оформление и упрощает интеграцию с HTML-контентом.

Вместо конкретного значения цвета для любого свойства внутри SVG, принимающего значение цвета, можно использовать ключевое слово currentColor. Вот простой пример с кругом в SVG:

```xml
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="currentColor" />
</svg>
```

В этом случае, если цвет SVG-элемента совпадает с цветом родительского элемента. Например, если он используется в меню, и меню красное, то и круг будет красным.

## SVG-изображение с состояниями

Виджет `SVG with states` (набор `basic`) показывает SVG-изображение, созданное вами, элементы которого меняются в зависимости от значений состояний, например, схема системы отопления, резервуар или стрелка ветра. Новый виджет начинается с примера изображения.

Выберите изображение и нажмите `Edit` в `Bindings`. В диалоговом окне щелкните элемент на изображении или в списке и добавьте привязку. Щелчок по изображению находит наименьшую часть; её группы отображаются над привязками. Привязка может изменять:

| Изменения          | Как                                                                                                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Текст              | Значение с единицей измерения и количеством десятичных знаков                                                                                                                                  |
| Цвет заливки       | От цвета при минимальном значении до цвета при максимальном. Если минимум и максимум совпадают, цвет меняется при достижении этого предела. Само состояние также может быть цветом (`#ff0000`) |
| Цвет линии         | Как цвет заливки, для линии элемента                                                                                                                                                           |
| Видимость          | Видим, пока состояние включено, выключено или удовлетворяет условию                                                                                                                            |
| Непрозрачность     | Диапазон значения становится от 0 до 100 % или от результатов, которые вы введете                                                                                                              |
| Вращение           | Диапазон значения (от 0 до 360) становится углом (от 0 до 360°). Элемент поворачивается вокруг своего центра или вокруг точки опоры, заданной в % от его размера                               |
| Уровень заполнения | Показывается только часть элемента до значения, снизу или с другой стороны                                                                                                                     |

Пока у состояния нет значения, элемент бледный, скрыт или отображается как нарисован, а текст показывает `–` или ваш собственный текст. Цвет - это цвет самого элемента: если привязана группа, её элементы со своим цветом сохраняют его.

Элемент находится по его `id`, иначе по `title`. Элемент, у которого нет ни того, ни другого, получает имя, составленное из его внешнего вида, поэтому он находится снова, когда в новой версии изображения появляется больше элементов, но не после того, как он был перерисован. В диалоговом окне перечислены привязки, элемент которых больше не находится в изображении, чтобы вы могли назначить им другой элемент. Чтобы этого избежать, назовите элементы в программе для рисования (Inkscape: Object Properties; Illustrator, Figma: имя слоя).

Изображение только отрисовывается: скрипты, ссылки, анимации, HTML внутри него и всё, что оно загрузило бы из других мест, удаляются. Шрифты должны быть установлены на устройстве, которое показывает страницу.

## Фоновые службы наборов виджетов

В среде выполнения отображается только открытое представление и представления с параметром "Отображать всегда", поэтому виджет существует только до тех пор, пока отображается его представление. Набор виджетов может предоставлять **фоновые службы** для того, что не должно отключаться от его представления — например, телефон, который должен оставаться зарегистрированным для звонка и отображать диалог входящего вызова поверх любого открытого представления.

Сервис — это компонент React, предоставляемый федерацией модулей набора как виджет (экспорт по умолчанию) и имеющий своё имя. `io-package.json`:

```json
"visWidgets": {
    "vis2IntercomWidgets": {
        "url": "intercom/customWidgets.js",
        "components": ["Phone"],
        "services": ["PhoneService"]
    }
}
```

Среда выполнения отображает каждый сервис только один раз, рядом с представлениями, пока проект открыт — не в редакторе. За это ей отдельная похвала. `VisServiceProps` из `@iobroker/types-vis-2`:

- `widgets` - виджеты набора (их) `widgetSet` (одно из названий набора, см. ниже) во всех представлениях проекта, которые может видеть пользователь: с разрешением на чтение для проекта, представления и виджета, и не исключено `visibility-groups` Каждый из них `{ view, id, tpl, data }`, с `data` Как указано в проекте, привязки не разрешаются.
- `adapter`, `socket`, `user` (без `system.user.`), `lang` и `changeView(view)`.

Он `visSet` виджеты набора возвращают `getWidgetInfo()` Название набора указывается в процессе выполнения; среда выполнения загружает только те наборы, которые использует проект. Набор может быть назван в честь адаптера, ключа или чего-либо еще. `name` своей коллекции в `visWidgets` — таким образом, один адаптер может обеспечить подключение нескольких комплектов, каждый из которых имеет свои собственные характеристики. `visSet`.

Сервис загружается только с использованием его набора параметров, то есть, если проект использует виджет из этого набора. Сервис, вызвавший сбой, не загружается, а представления и другие сервисы продолжают работу.

Более старая версия vis-2 игнорирует `services` Таким образом, виджеты должны работать и без них, например, сами удерживать телефон. Независимо от того, предоставляет ли запущенный vis-2 сервисы, виджет запрашивает их с помощью `window.visRxWidget.FEATURES?.includes('services')` — Например, чтобы сообщить пользователю в редакторе, что представление необходимо отображать «Всегда», только если это не так.

## Установленные наборы виджетов и их проблемы

Вкладка «Widgets» в настройках экземпляра перечисляет каждый набор виджетов, найденный vis-2, с его типом, адаптером, версией и виджетами, а также указывает, что с ним не так. Типы:

- `vis-1`: старые виджеты в HTML, отрисовываемые через can.js (папка `widgets/` адаптера)
- `vis-2`: виджеты, которые vis-2 поставляет сам
- `react`: React-виджеты адаптеров, загружаемые через module federation (`common.visWidgets`)
- `web components`: пользовательские элементы адаптеров, описанные манифестом (`common.webComponents`)

В таблице показаны значок адаптера и превью виджетов; щелчок по числу виджетов открывает их все с названиями. Виджет без изображения - это виджет, набор которого его не содержит, либо содержит только во время работы.

Проверяется только то, что можно увидеть без браузера. Набор, который падает при загрузке, редактор называет при открытии. Ошибки и предупреждения также попадают в «System health» админки, см. ниже.

AI-агенты получают полный список с сообщением `widgetSets` и `{"format": "json"}`.

## Состояние системы

vis-2 сообщает на странице «System health» админки 8.4 (сообщение `getHealth`, `common.supportedMessages.health`) то, что известно только ему: свою лицензию, загрузку виджетов, а также ошибки и предупреждения наборов виджетов, которые показывает вкладка «Widgets» (они ведут на эту вкладку). Виды обнаруженных проблем, которые там можно отключить:

| Добрый                 | Степень тяжести | Значение и что делать                                                                                                        |
| ---------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `licenseInvalid`       | ошибка          | Лицензия vis-2 недействительна; сообщение поясняет причину. Введите действительную лицензию в настройках экземпляра.         |
| `licenseExpiring`      | Предупреждение  | Лицензия vis-2 заканчивается в течение 14 дней.                                                                              |
| `widgetLicenseInvalid` | Предупреждение  | Набор виджетов, которому нужна лицензия, не имеет действительной. Введите её в настройках его адаптера.                      |
| `widgetFilesMissing`   | ошибка          | Файлы виджетов не удалось загрузить в файловое хранилище, или виджеты адаптера на другом хосте не удалось получить.          |
| `fileMissing`          | ошибка          | Файла набора нет в папке vis-2. Переустановите адаптер.                                                                      |
| `jsxRuntime`           | ошибка          | React-набор собран для React 18 и не работает в vis-2 с React 19. Обновите адаптер.                                          |
| `reactNotShared`       | ошибка          | React-набор не использует общий React с vis-2 и загрузил бы вторую копию. Его нужно собрать заново.                          |
| `duplicateName`        | ошибка          | Два адаптера поставляют React-набор с одинаковым именем; загружается только один из них.                                     |
| `nameMismatch`         | ошибка          | Файл vis-1 не назван по имени своего адаптера, поэтому vis-2 его пропускает.                                                 |
| `noUrl`                | ошибка          | `common.visWidgets` не указывает адрес набора.                                                                               |
| `manifestMissing`      | ошибка          | Манифест web-компонента отсутствует в файловом хранилище (`<adapter>.admin`).                                                |
| `manifestInvalid`      | ошибка          | Манифест web-компонента нельзя использовать; сообщение поясняет причину.                                                     |
| `moduleMissing`        | ошибка          | Модуль, на который указывает манифест web-компонента, отсутствует.                                                           |
| `noWidgets`            | Предупреждение  | Набор не содержит виджетов.                                                                                                  |
| `i18nMissing`          | Предупреждение  | Переводы React-набора отсутствуют; его виджеты показывают ключи вместо слов.                                                 |
| `developerMode`        | Предупреждение  | React-набор загружается с сервера разработки (`http://...`), а не из ioBroker.                                               |
| `duplicateTag`         | Предупреждение  | Два адаптера поставляют один и тот же пользовательский элемент; используется только один из них.                             |
| `remoteOld`            | Предупреждение  | Адаптер установлен только на другом хосте, и более новую версию его виджетов не удалось получить оттуда.                     |
| `remoteTooOld`         | Предупреждение  | Адаптер установлен только на другом хосте, и js-controller vis-2 слишком старый, чтобы получить его виджеты (требуется 8.0). |

Если пользователь может только обновить адаптер, сообщение об этом так и говорит; проблему самого адаптера должен исправить его разработчик.

## Разработка и отладка

Для внесения изменений в сам редактор vis-2, поиска ошибок и отладки необходимо выполнить следующие шаги.

1. Создайте форк репозитория iobroker/iobroker.vis-2 в своей учетной записи через пользовательский интерфейс GitHub.

2. Клонируйте репозиторий в директорию. Скопируйте URL-адрес из вашего репозитория GitHub. Команда выглядит так:

```shell
git clone https://github.com/<your profile name>/ioBroker.vis-2.git
```

3. Откройте загруженный репозиторий в вашей IDE.

4. Чтобы установить и загрузить все необходимые библиотеки, выполните следующую команду в терминале в корневом каталоге репозитория.

```shell
npm run install-monorepo
```

5. Чтобы запустить редактор в браузере, выполните следующую команду. Для этого необходимо, чтобы на порту 8082 был доступен уже запущенный отдельный экземпляр сервера iobroker.

```shell
npm run start
```

Сервер разработки прослушивает порт 3000 и запрашивает `http://localhost:8082` Во всём оно не служит само себе. Оба варианта можно изменить там, где это не подходит:

```shell
VIS_PORT=3005 npm run start                       # another port, if 3000 is taken
IOB_URL=http://192.168.178.45:8082 npm run start  # an ioBroker on another machine
```

- Отладка доступна в браузере, например, в Chrome (клавиша F12).
- При изменении файла поддерживается автоматическая перезагрузка редактора.

## Все

- ИИ-помощник
- Navigation verbessern
- Концепция резервного копирования (История проекта)

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
* (@GermanBluefox) New widget `SVG with states` (set `basic`): the elements of your own SVG picture show states as text, color, visibility, opacity, rotation or fill level. They are bound in a dialog, by a click in the picture (#785)

### 2.20.21 (2026-12-23)
* (@GermanBluefox) The set `google-fonts`, which brings only fonts, is no longer reported as "No widgets found"
* (@GermanBluefox) Fixed dimmer widget switch state not updating after slider interaction (#778)

### 2.20.20 (2026-12-21)
* (@GermanBluefox) The dialog to select an ID offers the views "Rooms" (room, then function) and "Functions" (function, then room) with the devices of type-detector, their types, the names and roles of their states and which of them are required; when only devices or channels can be selected, it shows their connection and error icons (gui-components 10.8.0)
* (@GermanBluefox) The devices and states in the dialog to select an ID show their icons instead of the first letter of their type
* (@GermanBluefox) The tab "Widgets" of the instance settings shows the icons of the adapters and the previews of the widgets
* (@GermanBluefox) A failed build of the widget pages no longer blocks every later build and the stop of the adapter; a stop during the build no longer logs "Unhandled promise rejection: DB closed"
* (@GermanBluefox) Fixed pasting of widgets/groups with Ctrl+V into another view (#775)
* (GermanBluefox) Player: optional stop, shuffle, repeat (off, one track, all) and album; adjustable sizes of title, artist, album and buttons; icons centred in their buttons (#757)
* (@GermanBluefox) Fixed visibility of toolbar icons in light/dark editor theme (#771)
* (@GermanBluefox) The widgets of the sets `relative` and `absolute` look calmer and more alike, in all four themes. The name is 14 px instead of 12 px and the value 22 px in medium instead of 20 px in bold; the icon of a card sits on a small plate tinted in the colour of the state, the card has a hairline instead of the divider around it, 14 px of radius and 12 px of air. The icons of the cards are outlined instead of filled. Toggles, sliders and buttons share one face: a slimmer toggle, a slider of 6 px with a white knob, and the buttons of a blind, the modes of a thermostat, the buttons of an alarm system and the jump links filled faintly instead of outlined, the modes in 13 px instead of 11 px
* (@GermanBluefox) Colour says the state and nothing else: green no longer means "all is well". A switch that is on is blue, a closed window, a locked door and a disarmed alarm system stay quiet, an unlocked door and a finished washing machine are yellow like an open window, somebody at home is blue. The thermostat keeps its colours
* (@GermanBluefox) Blind: the card is reduced to the window and its buttons. The value stands on the window, the blind is pulled with the finger to any position, the buttons send it to the ends; the slider under it and the word beside the number are gone. A new blind and a new window take three rows of a section instead of four; the ones already placed keep their size. The new setting "Draw the window" (on by default) can leave the window out; the card then shows the value under the name and one row with the slider between the down and the up button, stop beside the value where the device has one; on a card too narrow for that, half a phone, the two buttons move beside the value and the slider gets the whole width - for small cards and phones. A blind with a position but no buttons of its own gets the slider alone, one with buttons but no position the two buttons alone. The slats are drawn finer
* (@GermanBluefox) A switch on a card higher than it needs shows its icon large between the name and the value instead of leaving a hole there; on a card of normal height nothing changes
* (@GermanBluefox) Thermostat: the temperature of the room on the left, what it is set to on a small plate on the right instead of as quiet text
* (@GermanBluefox) Window: the drawing leaves some air around itself and shows the panes of a closed window with a little light on the glass; the knob comes with the leaf when it opens. In German a closed window says "Zu" instead of "Geschlossen", which fits a card of half a phone
* (@GermanBluefox) The header of a section: the name in 19 px, the second line in 13 px and not in italics, the values beside it a little quieter
* (@GermanBluefox) Washing machine, dryer, dishwasher: the word under the ring is gone - the ring already says `off`, `done` or the time left. When it will be done stands under the ring where the ring shows the programme. A machine whose status says `done` or `finished` is no longer drawn as running
* (@GermanBluefox) The temperatures of a thermostat as buttons are as round as the plate under the icon and stay in one row on a narrow card, as `18°` instead of `18°C`; on a card a third of a phone wide the set temperature beside the room's says `14,5°` instead of `Soll 14,5°C`, which stood on top of it
* (@GermanBluefox) A value with its history: the number stands under the name and the curve in the lower half of the card, fading towards the floor, instead of running behind the number
* (@GermanBluefox) Fill level: the number in the font and weight of the other cards, the scale readable at 10 px at least and on a short tank only with its two ends
* (@GermanBluefox) Weather: fog no longer puts four grey bars behind the temperature, which looked like a card still loading. The days of the forecast have air around their name and temperatures, which stood on the border of the day; the picture takes the room left between them, and on a short card the name and the temperatures are a little smaller
* (GermanBluefox) The CSS tab shows the saved CSS right away and can no longer overwrite it with an empty text before it is loaded (#766)
* (@GermanBluefox) Reports to the system health of admin 8.4: a license that is not valid or ends soon, widgets that cannot be loaded and widget sets without a valid license
* (@GermanBluefox) The instance settings have a tab "Widgets": which widget sets vis-2 found, of which type (vis-1, vis-2, react, web components), from which adapter and version, with their widgets, and what is wrong with them - a file missing on disk or in the file storage, a React set built for React 18, a set in developer mode, two sets of the same name, a web component whose manifest or module is missing or invalid, a set that could not be copied from another host. AI agents get the same list with the message `widgetSets` (`{"format": "json"}`)
* (@GermanBluefox) The system health of admin also shows the errors and warnings of the widget sets, each with a link to the tab "Widgets"

### 2.20.19 (2026-12-13)
* (@GermanBluefox) Renaming a view no longer makes the editor load everything again. Its open tab kept the old name, and for a moment the editor showed a view that was no longer there: it dropped all its panels for that and loaded every object and widget set anew - on a large installation long enough to look as if the editor never finished loading. The view keeps its place in the list of views and its tab keeps its place among the open ones; undo and redo of the rename go back to the view under the other name instead of an empty editor, and a redo right after an undo no longer fails
* (@GermanBluefox) A widget no longer stands still on a state that changes more often than every 50 ms (#762). Each change started the short wait before the widget is drawn anew, so the widget stood still as long as the changes kept coming and jumped on only in a pause - for a fast PLC value every few seconds, on all clients at the same time. Now it is drawn at least every 50 ms with the latest value
* (@GermanBluefox) The fill level widget can also warn from above (#764): besides "Warn below" it has "Warn above", for a septic tank or a waste water tank that must not run over
* (@GermanBluefox) Media player widget: the icons of the previous and next buttons stand in the middle of their buttons, and the knob of the volume slider no longer covers the mute button when it is all the way to the left (#757)

### 2.20.18 (2026-12-11)
* (@GermanBluefox) admin shows where the views use states (message `getStateUsages`); its links open the editor at the widget

### 2.20.17 (2026-12-06)
* (@GermanBluefox) The meter gauge (`tplJqplotGauge`) is laid out as the jqPlot widget did it again. Since it is drawn as SVG, it scaled a drawing of 460x280 into the widget: radii set in px, such as those of the colored bands, shrank with a smaller widget, so it looked like a small gauge inside a big one, and the title was written into the ring with `<br>` shown as text. The gauge is drawn in px of the real size now, with the title as HTML above it; the ticks run from min to max with small ticks between them, and the faint shadow of jqPlot is back (a shadow transparency of 0 turns it off)
* (@GermanBluefox) The label of an input field (`tplValueInput`) with the look `outlined` - the one of every field that has no look set - is no longer cut off at the top, whatever the height of the widget. The look `filled` can be selected; the list offered `standard` twice

## License
 Copyright (c) 2021-2026 Denis Haev, https://github.com/GermanBluefox <dogafox@gmail.com>,
  
 Creative Common Attribution-NonCommercial (CC BY-NC)

 http://creativecommons.org/licenses/by-nc/4.0/

![CC BY-NC License](https://github.com/GermanBluefox/DashUI/raw/master/images/cc-nc-by.png)

Short content:
Licensees may copy, distribute, display and perform the work and make derivative works based on it only if they give the author or licensor the credits in the manner specified by these.
Licensees may copy, distribute, display, and perform the work and make derivative works based on it only for noncommercial purposes.
(Free for non-commercial use).