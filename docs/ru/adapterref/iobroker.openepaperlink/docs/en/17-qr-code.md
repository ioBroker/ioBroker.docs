---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md
title: QR-код
hash: lG4HaLrPzSSeiqRDEMkDdVyf9uo8R8lJYbn2ZC6HX1s=
---
# QR-код

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущая: [Уведомления, Blockly и изображение для метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

Начиная с версии 0.10.0 метка может отображать QR-коды: доступ к гостевой Wi-Fi сети, ссылку или текст. Тот, кто отсканирует код телефоном, подключится к Wi-Fi или откроет страницу.

![Шаблоны "Гостевой Wi-Fi" и "Ссылка как QR-код" в размерах 250x122, 296x128, 400x300 и 128x296](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-templates.png)

Макет с QR-кодом всегда передается на метку как изображение, никогда как JSON.

## Настройка гостевой Wi-Fi сети

Вам понадобятся название Wi-Fi сети и её пароль. Используйте **гостевую сеть**, никогда не используйте основную сеть: тот, кто увидит метку, получит доступ к сети.

1. **Создайте состояние для пароля:** в админ-панели в разделе **Объекты** создайте состояние типа **string** в `0_userdata.0`, например `0_userdata.0.guest_password`, и введите пароль как его значение. При типе "number" ведущие нули будут потеряны.
2. **Скопируйте шаблон:** на вкладке **Макеты** нажмите **Из библиотеки**, выберите размер метки и скопируйте "Гостевой Wi-Fi".
3. **Назначьте его:** откройте метку на вкладке **Метки**, выберите "Макет из ioBroker" и шаблон. В разделе **Параметры**:
   - `ssid`: название Wi-Fi сети, точно как в роутере (важен регистр букв).
   - `security`: оставьте пустым для WPA (подходит и для WPA2). Остальные значения перечислены в разделе [Шифрование](#encryption).
   - `password`: установите **пароль из** в значение "Точка данных" и выберите состояние из шага 1.
   - `title`: заголовок, пустое значение = по умолчанию.
4. Под параметрами диалог сообщает, читается ли код на этой метке.
5. Выберите "По изменению" в качестве **Триггера**. Тогда метка получит новый код сразу после изменения пароля в состоянии.
6. **Сохраните назначение**, затем нажмите **Отправить пробный запрос**.

![Диалог метки с параметрами шаблона "Гостевой Wi-Fi"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-dialog.png)

### Название и шифрование из адаптера unifi

С адаптером `unifi` название и шифрование поступают напрямую из контроллера. Установите **SSID из** и **безопасность из** в значение "Точка данных":

| Параметр   | Состояние                                                          |
| ---------- | ------------------------------------------------------------------ |
| `ssid`     | `unifi.0.default.wlans.<wlan>.name`                                |
| `security` | `unifi.0.default.wlans.<wlan>.security`                            |
| `password` | ваше собственное состояние, например `0_userdata.0.guest_password` |

`<wlan>` - это короткое название вашей гостевой сети в списке объектов, `default` - название сайта. `unifi` не предоставляет пароль. Без `unifi` вы вводите название и шифрование как текст; ничего больше не требуется.

### Сканирование

- **iPhone (iOS 11 или новее):** наведите приложение "Камера" на код и нажмите на подсказку о Wi-Fi.
- **Android (10 или новее):** откройте QR-сканер в настройках Wi-Fi. На многих устройствах работает и приложение "Камера".

## Связь

Шаблон "Ссылка как QR-код" имеет параметры `link` (адрес с `https://`), `title` (заголовок) и `caption` (одна строка под ним, пустое значение = нет). Чем короче ссылка, тем крупнее квадраты и тем проще сканирование.

`link` может также поступать из состояния: установите **ссылка из** в значение "Точка данных".

Ссылка с ключом доступа в адресе **не** защищена: она находится в макете или в параметрах, а предпросмотр адаптера показывает коды со ссылкой или текстом в читаемом виде. Защищены только коды Wi-Fi [защищены](#where-the-password-is).

## QR-код в собственном макете

![QR-код в редакторе макетов с полями для доступа к Wi-Fi](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-element.png)

В [редакторе макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md) элемент **QR-код** в разделе "Элементы" добавляет код.

- **Содержимое кода:** "Ссылка или текст" или "Доступ к Wi-Fi".
- **Ссылка или текст:** фиксированный текст, либо состояние или параметр с кнопками рядом с полем.
- **Доступ к Wi-Fi:** редактор сам создает параметры `ssid`, `security` и `password`. В поле **Пароль из** выберите "Параметр метки", "Точка данных" или "Без пароля (открытая сеть)". Макет не принимает пароль в открытом виде, так как он попал бы в каждый экспорт. При "Без пароля" редактор устанавливает шифрование в `open`.
- **Скрытая сеть:** только для Wi-Fi, который не передает свое название. iPhone не подключаются к ней по коду.

Код всегда черно-белый, с обязательным отступом в 4 квадрата. Правила цвета на него не влияют. Под полями редактор сообщает, насколько он читаем.

**Отправить на метку** использует только значения параметров по умолчанию. Поэтому код Wi-Fi с названием и паролем из параметров требует назначения в [диалоге метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#assign-a-layout).

## Когда код читаем

Важно, сколько пикселей в ширину занимает один квадрат кода:

| Пикселей на квадрат | Результат                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 3 или больше        | хорошо читается                                                                                                   |
| 2                   | отрисовывается, но читается только вблизи и не на каждом телефоне; предупреждение в диалоге и в `content.warning` |
| 1                   | не отрисовывается, остальная часть макета отрисовывается                                                          |

В редакторе нельзя сделать код меньше, чем требует его содержимое, при 3 пикселях. Если он выходит за край метки, учитывается только видимая часть. Если содержимое поступает из параметра или состояния, редактор считает с примерным значением (Wi-Fi: 111 x 111 пикселей); если реальное содержимое длиннее, диалог метки сообщит об этом.

Столько помещается при 3 пикселях в код по всей короткой стороне метки:

| Короткая сторона | Ссылка или текст     | Wi-Fi: название и пароль вместе |
| ---------------- | -------------------- | ------------------------------- |
| 80               | не читается          | не читается                     |
| 104              | 32 символа           | 14 символов                     |
| 122              | 53 символа           | 35 символов                     |
| 128              | 78 символов          | 60 символов                     |
| от 136 до 144    | 106 символов         | 88 символов                     |
| 152 или больше   | 134 символа и больше | 116 символов и больше           |

Буквы с диакритическими знаками и символы `\ ; , : "` считаются дважды. В 160x80 нет ни одного из двух шаблонов, в 212x104 - только "Ссылка как QR-код".

## Шифрование

| Значение `security`                        | Код                                                                        |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| пусто, `WPA`, `WPA2`, `wpapsk`             | WPA с паролем                                                              |
| `WPA2/WPA3` и другие смешанные варианты    | WPA с паролем                                                              |
| `WPA3`, `SAE`                              | WPA с дополнением "только WPA3". Старые телефоны не могут его использовать |
| `WEP`                                      | WEP с паролем                                                              |
| `open`, `none`, `nopass`                   | открытая сеть без пароля                                                   |
| `wpaeap`, `enterprise`, `802.1X`, `radius` | не поддерживается: код не выводится                                        |

Регистр букв не имеет значения.

## Где находится пароль

Пароль содержится только в коде, но не в виде текста на метке. Для всего остального:

- **Скрывается:** предварительные изображения в диалоге метки и на плитках, изображение из `getTagImage` и файлы в
  `openepaperlink.0.previews` вместо кода Wi-Fi показывают поле с "QR". Редактор всегда рисует пример пароля.
- **Скрываются и другие коды:** на изображении, которое адаптер получает от точки доступа (в том числе с `getTagImage`), скрываются все QR-коды, даже
  ссылка или код на изображении другой программы. Адаптер не может точно определить, что содержит код. Сама метка отображает все
  коды обычным образом. На изображении остаётся читаемым только тип содержимого "QR-код" точки доступа.
- **Никогда не включается:** журнал, `content.lastError`, `content.warning`, отчёты об ошибках (Sentry) и экспортированные макеты. После импорта вы снова вводите
  пароль в метке.
- **Работает только в коде:** если вы также помещаете параметр или состояние пароля в текст того же макета, там он остаётся пустым.
- **Читается в ioBroker:** если пароль введён как текст, он находится в `tags.<MAC>.content.params` (на страницах в `content.pages`); в виде состояния он
  находится только в вашем состоянии. Состояние предпочтительнее: одно место хранения и собственные права доступа. Резервные копии ioBroker содержат оба варианта.
- **Читается в домашней сети:** изображение с кодом находится на точке доступа и может быть получено там без входа в систему. Любой, кто находится в вашей
  домашней сети, может прочитать гостевой пароль.
- **Ограничение:** если журнал ioBroker работает на уровне `silly`, ioBroker сам записывает в журнал каждое изменение состояния вместе с его значением. Адаптер истории
  сохраняет `content.params`, если вы его включили.

## Если код отсутствует

Причина указана в `content.warning` метки и один раз в виде предупреждения в журнале, но никогда не содержит текст кода:

| `content.warning`                    | Значение и что делать                                                                                             |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `qr: name missing`                   | Имя Wi-Fi пустое. Проверьте параметр `ssid` или состояние.                                                        |
| `qr: password missing`               | Пароль пустой. Проверьте состояние; для открытой сети установите `security` в `open`.                             |
| `qr: text missing`                   | Ссылка или текст пустые.                                                                                          |
| `qr: security not supported`         | The [шифрование](#encryption) не работает с QR-кодом.                                                             |
| `qr: hard to read`                   | 2 пикселя на квадрат: код есть, но сканируется с трудом. Используйте более короткое содержимое или большую метку. |
| `qr: too small`                      | Содержимое слишком длинное для элемента. Код не выводится.                                                        |
| `qr: password used outside the code` | Пароль также используется в других местах макета. Там он остаётся пустым.                                         |

Если телефон считывает код, но не подключается, неверны имя, пароль или шифрование. Сети только с WPA3 и
скрытые сети работают не на всех телефонах.

## Возврат к более старой версии

Версии до 0.9.0 по-прежнему читают макеты с QR-кодом, но вместо него показывают пустую область. **Прежде чем** вернуться, назначьте каждой метке с
кодом Wi-Fi другой макет и дождитесь его отображения. Иначе более старая версия при запуске сохранит изображение с читаемым кодом среди своих предварительных изображений.