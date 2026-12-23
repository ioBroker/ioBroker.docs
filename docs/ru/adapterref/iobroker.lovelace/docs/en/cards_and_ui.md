---
chapters: {"pages":{"en/adapterref/iobroker.lovelace/README.md":{"title":{"en":"ioBroker.lovelace"},"content":"en/adapterref/iobroker.lovelace/README.md"},"en/adapterref/iobroker.lovelace/docs/en/README.md":{"title":{"en":"ioBroker.lovelace — Documentation"},"content":"en/adapterref/iobroker.lovelace/docs/en/README.md"},"en/adapterref/iobroker.lovelace/docs/en/entities.md":{"title":{"en":"Entities"},"content":"en/adapterref/iobroker.lovelace/docs/en/entities.md"},"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md":{"title":{"en":"Custom cards, themes & UI tips"},"content":"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md"},"en/adapterref/iobroker.lovelace/docs/en/features.md":{"title":{"en":"Features"},"content":"en/adapterref/iobroker.lovelace/docs/en/features.md"},"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md":{"title":{"en":"Migrating themes (2026 frontend update)"},"content":"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md
title: Советы по созданию пользовательских карточек, тем и интерфейсов
hash: /1m5hmnM4P7/1eAlQLiEtO808nEM0ZPrTvsX82ijVwA=
---
![Логотип](../../../../../en/adapterref/iobroker.lovelace/admin/lovelace.png)

# Пользовательские карточки, темы и советы по интерфейсу

- [Пользовательские карточки](#custom-cards)

## Пользовательские карточки

Lovelace можно расширить самодельными карточками (`custom cards`). Они поставляются в виде JavaScript-файла (\*.js), который загружается на вкладку `Custom Cards` в настройках экземпляра или в `lovelace.<instance>/cards` через раздел `Files` в Admin. На вкладке перечислены установленные карточки и версия, которую каждая карточка сообщает о себе.

Чтобы выполнить загрузку из командной строки на машине, где установлен iobroker:

`iobroker file write PATH_TO_FILE\bignumber-card.js /lovelace.0/cards/`

Все файлы из каталога `cards` включаются автоматически, и адаптер следит за этим каталогом: карточка, которая добавлена, заменена или удалена (здесь, в файловом браузере ioBroker или из командной строки), подхватывается без вашего участия. Чтобы использовать новую карточку, перезагрузите браузер, перезапуск адаптера для этого не нужен. `Reload cards` на вкладке делает то же самое по запросу, на случай если какое-то изменение вдруг было пропущено.

Если карточке требуются дополнительные ресурсы (файлы css или js), воссоздайте структуру папок в каталоге `cards` и поместите туда эти файлы. Адаптер определяет URL, которые начинаются с `/hacsfiles/`, и перенаправляет их в каталог `cards`. Поэтому, если вы видите ошибки `404` для URL, содержащих `/hacsfiles/`, соответствующим образом измените структуру папок. Например, карточка, которой нужен `/hacsfiles/folder1/folder2/file3.json`, должна находиться по пути `/lovelace.0/cards/folder1/folder2/file3.json`.

Часто пользовательские карточки хранятся на GitHub в виде исходников, и перед использованием их необходимо скомпилировать. Проверьте меню `Releases` на GitHub на наличие скомпилированных файлов, например [Релизы mini-graph-card](https://github.com/kalkih/mini-graph-card/releases) (ищите `mini-graph-card-bundle.js`).

### Протестированные карты

Следующие карточки были протестированы разработчиком или сообществом и работают. В общем, большинство карточек должны работать. Проблемы обычно связаны с несовместимостью используемой версии Lovelace и карточки, поэтому рекомендуется использовать новейшие версии карточек.

- **[Clockwork Card](https://github.com/barleybobs/ha-clockwork-card)** - рабочий форк (оригинал больше не поддерживается). Настройка: см. [часы](#clock). Датчика времени нет: время берется из браузера, поэтому настройте его без `entity_id` и с часовыми поясами.
- **[Mini Media Player](https://github.com/kalkih/mini-media-player)** - очень настраиваемый медиаплеер, который также поддерживает [синтез речи и кнопки быстрого доступа](#mini-media-card-with-tts-and-shortcuts).
- **[Mini Graph Card](https://github.com/kalkih/mini-graph-card)** - очень настраиваемая карточка для данных датчиков, которая отображает несколько объектов в виде графиков или столбчатых диаграмм.

## Виджеты адаптеров ioBroker (веб-компоненты)

Адаптеры могут передавать виджеты в виде _веб-компонентов_ (тех же, что показывают vis-2 и другие визуализации, см. [`@iobroker/web-components`](https://github.com/ioBroker/web-components)). Адаптер поставляет карточку `iob-web-component-card`, которая отображает их в Lovelace. Ничего устанавливать не нужно: достаточно включить **Карточки веб-компонентов** в настройках экземпляра (по умолчанию выключено).

![Панель тревоги home-guard и виджет погоды openmeteo-notify в виде карточек Lovelace](../../../../../en/adapterref/iobroker.lovelace/docs/de/media/web-components.png)

- В выборе карточек каждый веб-компонент установленных адаптеров имеет собственную запись (`ioBroker: <name>`). Выберите её и настройте в редакторе карточки: настройки те же, что и у компонента, с теми же списками и полями, что и в vis-2.
- Высота следует за содержимым; `height: 500` фиксирует её. Компонент, у которого в манифесте задано `size.autoHeight`, получает `autoHeight = true` и отображается в своей естественной высоте, поэтому карточка увеличивается при открытии раздела и уменьшается обратно.
- Карточка использует подключение, которое Lovelace и так использует, с правами вошедшего в систему пользователя - без второго подключения к адаптеру web.

```yaml
type: custom:iob-web-component-card
adapter: home-guard
component: home-guard-panel
settings:
  instance: home-guard.0
```

Для разработчиков: карточка обменивается с адаптером через websocket-сообщения `iobroker/info`, `iobroker/get_state`, `iobroker/set_state`, `iobroker/subscribe_states`, `iobroker/get_object`, `iobroker/get_object_view`, `iobroker/send_to` (требуется соответствующий _sendto_ пользователя), `iobroker/get_history` и `iobroker/read_file`. React для компонентов, созданных на его основе, раздаётся по адресам `/lib/esm/react-19.js` и `/lib/esm/react-18.js`, так же как для web и admin. `iobroker/read_file` читает только файлы в каталоге `webcomponents/` из `<adapter>.admin`.

Безопасность: карточка загружает JavaScript установленных адаптеров и выполняет его в панели управления (а также вычисляет выражения `hidden`/`disabled` из их манифестов). Доверие здесь такое же, как для карточек admin, vis-2 и custom: установленный адаптер может выполнять код в панели управления. Без аутентификации карточки действуют с правами пользователя _Запускать от имени_. При `admin` там любой, кто может обратиться к порту, также может отправлять сообщения во все экземпляры (`iobroker/send_to`). Поэтому включайте эту настройку только тогда, когда вы используете эти карточки, и желательно с аутентификацией или с пользователем _Запускать от имени_, имеющим ограниченные права.

## Собственные изображения

Пользовательские изображения (например, для фона) можно загрузить через тот же диалог, что и пользовательские карточки. Используйте их в конфигурации lovelace следующим образом:

`background: center / cover no-repeat url("/cards/background.jpg") fixed`

или

`background: center / cover no-repeat url("/local/custom_ui/background.jpg") fixed`

Подробнее о фонах в lovelace [здесь](https://www.home-assistant.io/lovelace/views/#background).

## Темы

Темы можно задать в диалоговом окне настроек ioBroker. С обновлением фронтенда 2026 года обработка тем изменилась - см. [заметки о миграции темы](/#/docs/adapterref/iobroker.lovelace/docs/en/theme_migration.md). Вставьте примерно следующее:

```yaml
midnight:
  # Main colors
  primary-color: '#5294E2'
  accent-color: '#E45E65'
  dark-primary-color: 'var(--accent-color)'
  light-primary-color: 'var(--accent-color)'
  # Text colors
  primary-text-color: '#FFFFFF'
  secondary-text-color: '#5294E2'
  disabled-text-color: '#7F848E'
  # Background colors
  primary-background-color: '#383C45'
  secondary-background-color: '#383C45'
  divider-color: 'rgba(0, 0, 0, .12)'
  # Paper card
  paper-card-background-color: '#434954'
  paper-item-icon-active-color: '#F9C536'
```

(Полный пример - [тема midnight](https://community.home-assistant.io/t/midnight-theme/28598/2). Обратите внимание, что многие переменные `paper-*` старой системы тем устарели - см. заметки по миграции.)

## Иконки

Используйте иконки в виде `mdi:NAME`, например `mdi:play-network`. Названия можно найти здесь: <https://pictogrammers.com/library/mdi/>

## Советы по интерфейсу

### Язык, формат чисел и дат

Язык панели управления задается настройкой адаптера `Language` (для `same as ioBroker` используется системный язык ioBroker). Это только значение по умолчанию: язык, выбранный во фронтенде в разделе _Profile_, имеет приоритет и сохраняется для каждого пользователя. Язык браузера больше не используется.

Формат чисел, времени и даты, часовой пояс и первый день недели задаются отдельными настройками, которые также находятся в разделе _Profile_. Каждую из них можно оставить в значении `language` (следовать языку интерфейса) или задать фиксированный формат. Так, например, панель управления может быть на английском языке с немецким форматированием чисел.

Без активированной аутентификации все браузеры используют один профиль, поэтому такое изменение применяется ко всем браузерам.

### Настройка строки заголовка

Заголовок окна можно настроить с помощью расширения [card-mod](https://github.com/thomasloven/lovelace-card-mod). Добавьте следующий YAML в свою собственную тему:

Удалите колокольчик:

```yaml
  card-mod-theme: THEMENAME
  card-mod-root: |
    mwc-icon-button[label] { display: none; }
```

Удалить search и assist:

```yaml
  card-mod-theme: THEMENAME
  card-mod-root: |
    mwc-icon-button[label] { display: none; }
    ha-icon-button[slot="actionItems"] { display: none; }
```

Удалите поиск, assist и меню с точками:

```yaml
  card-mod-theme: THEMENAME
  card-mod-root: |
    mwc-icon-button[label] { display: none; }
    ha-icon-button[slot] { display: none; }
```

Полностью скрыть строку заголовка: установите состояние `lovelace.0.instances.hideHeader` в `true` (после перезагрузки это уберет заголовок во всех браузерах). Состояние также существует для каждого экземпляра, поэтому его можно задать отдельно для каждого браузера.

#### Полная тема, которая выглядит как стандартная, но без колокольчика

Приведённые выше фрагменты работают только внутри темы. Если вы не хотите создавать тему самостоятельно, вот небольшая самодостаточная тема (`no-bell-icon`), которая примерно соответствует стандартному тёмному оформлению и убирает колокольчик. Вставьте её в конфигурацию тем, затем выберите её (например, через состояние `lovelace.0.instances.set_theme`). Тема становится доступна для выбора только после того, как объект создан и адаптер перезапущен.

```yaml
no-bell-icon:
  primary-background-color: "#111111"
  card-background-color: "#1c1c1c"
  secondary-background-color: "#282828"
  primary-text-color: "#e1e1e1"
  secondary-text-color: "#9b9b9b"
  disabled-text-color: "#6f6f6f"
  divider-color: "rgba(225, 225, 225, .12)"

  input-label-ink-color: var(--primary-text-color)
  ha-color-form-background: var(--card-background-color)
  ha-color-form-background-hover: var(--light-primary-color)
  ha-color-form-background-disabled: var(--primary-background-color)
  wa-color-neutral-fill-normal: var(--ha-color-on-primary-normal)

  # Hide the bell icon in the toolbar. Requires card-mod.
  # https://github.com/thomasloven/lovelace-card-mod
  card-mod-theme: no-bell-icon
  card-mod-root-yaml: |
    .: |
      mwc-icon-button[label] {
        display: none;
      }
```

### Карточка Mini Media с TTS и ярлыками

Карточка Mini Media поддерживает ввод текста для преобразования в речь (TTS) для умных колонок (Echo, Google Home, …) и кнопки быстрого доступа для песен / радиостанций. TTS использует сервис, который ioBroker не поддерживает из коробки, поэтому необходима специальная настройка для ioBroker:

```yaml
tts:
  platform: iobroker
  entity_id: input_text.multimedia_Alexa_Arbeitszimmer_Commands_speak
```

`platform` должен быть `iobroker`. `entity_id` должен указывать на существующий текст `entity`, который затем заполняется текстом - так что можно использовать любую систему преобразования текста в речь ioBroker.

Кнопки быстрого доступа могут вызывать любой сервис; для ioBroker хорошо подходит что-то вроде этого:

```yaml
shortcuts:
  columns: 4
  buttons:
    - icon: 'mdi:pirate'
      type: service
      id: input_text.set_value
      data:
        entity_id: input_text.multimedia_Alexa_Arbeitszimmer_Player_playSongAmazon
        value: Piraten von Karsten Glück
    - icon: 'mdi:cake'
      type: service
      id: input_text.set_value
      data:
        entity_id: input_text.multimedia_Alexa_Arbeitszimmer_Player_playSongAmazon
        value: Wie schön dass du geboren bist
```

`input_text.set_value` записывает текст в точку данных; `entity_id` - это текстовая сущность, а `value` - текст для записи.

![мини-медиаплеер с TTS и сочетаниями клавиш](../../../../../en/adapterref/iobroker.lovelace/docs/de/media/mini-media-player.JPG)

### Часы

Встройте время, например, с помощью [Clockwork Card](#tested-cards). Датчика времени нет; время предоставляет браузер:

```yaml
type: 'custom:clockwork-card'
title: Time
locale: en-gb
other_time:
  - Europe/Berlin
```

Чтобы скрыть блок справа, скройте его вместе с карточкой `card-mod`:

```yaml
type: 'custom:clockwork-card'
title: Time
style: |
    .other_clocks { display: none }
locale: en-gb
other_time:
    - Europe/Berlin
```

### Привязки Markdown

Карточка Markdown может использоваться с привязками, как в [iobroker.vis](https://github.com/ioBroker/ioBroker.vis#bindings-of-objects).

Например, текст `Admin adapter is {a:system.adapter.admin.0.alive;a === true || a === 'true' ? ' ' : 'not '} *alive*.` превращается в `Admin adapter is alive` в карточке markdown. Кроме того, можно использовать шаблоны Home Assistant (`{{ states("…") }}`, `is_state`, `state_attr`, `now()`, …).