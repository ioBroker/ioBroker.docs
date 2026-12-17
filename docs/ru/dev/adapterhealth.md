---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/adapterhealth.md
title: Сообщение getHealth для состояния системы
lastChanged: 17.12.2026
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: t94+Hu9kMNaVByTwiDV0iM14DRr+Tp4NuO8dwz/ejgk=
---
# Сообщение `getHealth`: то, что известно только адаптеру

Страница «Состояние системы» в admin (пункт меню «Health», кот Mio) проверяет всю систему: хосты, которые не работают,
экземпляры, которые остановились, устройства, которые не подключены, объекты, которые ссылаются на несуществующее, резервные копии, которые слишком стары.
Всё это admin видит извне, по объектам и состояниям.

Некоторые вещи известны только адаптеру: что срок действия его лицензии истекает через неделю, что облако больше не принимает его логин,
что скрипт был остановлен из-за ошибок, что устройству нужно обновление прошивки. Для этого адаптер объявляет
`common.supportedMessages.health` и отвечает на сообщение `getHealth` списком находок. admin показывает их на
странице «Состояние системы», учитывает в оценке и сообщает об ошибке как об уведомлении ioBroker, так же как собственные
находки.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "health": true
    }
}
```

Если `common.supportedMessages` ещё не существует, оставьте `messagebox`, `getHistory` и `supportStopInstance` и добавьте
их записи в него, как описано в разделе [справки по сообщениям](/docs/dev/adapterhelp.md).

!> Как только `common.supportedMessages` становится объектом, js-controller игнорирует `common.messagebox`. Он создаёт
почтовый ящик сообщений экземпляра, если хотя бы одна запись `supportedMessages` не равна `false`.

Сообщение идёт от admin напрямую к экземпляру, js-controller с ним ничего не делает. Схема
`io-package.json` и типизация (`ioBroker.HealthRequest`, `ioBroker.HealthFinding`, `ioBroker.HealthAnswer`) знают
`supportedMessages.health` начиная с релиза js-controller после 8.0.2, admin запрашивает его начиная с релиза после 8.3.30.
Для более старых `@iobroker/types` объявите типы самостоятельно, по описанию ниже.

## Когда admin запрашивает

admin запрашивает во время своей глубокой проверки: каждый час (по умолчанию), когда открывается страница «Состояние системы» и последняя проверка
старше 5 минут, по кнопке «Проверить снова» и после ремонта.

- Только экземпляры, которые включены и работают (`system.adapter.<instance>.alive` равно `true`). Экземпляр, который не работает,
  не опрашивается: состояние системы сообщает о нём сам.
- Сообщение — `{ lang }`, язык системы (`ioBroker.HealthRequest`).
- Ответ должен прийти в течение **10 секунд**. Иначе экземпляр отображается как «нет ответа» без находок.
- В разделе «Что проверяет Mio» каждый адаптер, который сообщает о находках, получает переключатель, и по одному переключателю на каждый вид находки, о котором он сообщил. Адаптер, выключенный там, больше не опрашивается.

## Ответ

Список находок или `{ findings: [...] }`. Всё в порядке: пустой список.

```ts
interface HealthFinding {
    check: string;
    severity: 'error' | 'warning' | 'info';
    lens?: 'running' | 'config' | 'devices' | 'security' | 'recovery' | 'tidy';
    subject?: string;
    title: ioBroker.StringOrTranslated;
    message: ioBroker.StringOrTranslated;
    link?: string;
}
```

| Поле       | Значение                                                                                                                                                                                                                                                                               |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check`    | Вид находки, например `licenseExpires`: буквы, цифры, `_` и `-`, не более 64 символов. Находки одного вида показываются вместе под одним `title`, в том числе находки двух экземпляров одного адаптера.                                                                                |
| `severity` | `error`: что-то не работает. `warning`: скоро перестанет работать или работает плохо. `info`: полезно знать. Всё остальное считается `warning`.                                                                                                                                        |
| `lens`     | Область оценки: `running` (эксплуатация), `config` (конфигурация), `devices` (устройства), `security` (безопасность), `recovery` (резервное копирование), `tidy` (порядок). `config`, если не задана или неизвестна.                                                                   |
| `subject`  | Предмет, например `script.js.Heating` или имя устройства; экземпляр, если не задан. Две находки одного вида должны иметь разные предметы, иначе показывается только первая. Не более 200 символов.                                                                                     |
| `title`    | Заголовок всех находок этого вида, например «Лицензии, которые скоро истекают». Не более 120 символов.                                                                                                                                                                                 |
| `message`  | Что именно не так, например «Лицензия истекает 3 января». Не более 500 символов.                                                                                                                                                                                                       |
| `link`     | Где это исправляется: если начинается с `#`, то маршрут внутри admin (например, `#tab-javascript/script.js.Heating`), иначе URL `http://` или `https://`. Если не задано или задано что-то иное, открываются настройки экземпляра (`#tab-instances/config/system.adapter.<instance>`). |

admin берёт не более **20** находок одного экземпляра и обрезает слишком длинные тексты: оценка не должна зависеть от того, сколько адаптер сообщает. Находка без `check`, `title` или `message` пропускается. Ответ `{ error: '...' }` включает экземпляр с этой ошибкой и без находок.

### Правила

- **Находка — это состояние, а не событие.** Она сообщается, пока условие истинно, и исчезает, как только адаптер перестаёт её сообщать. Адаптеру не нужно помнить, что он сообщал, и ничего не нужно очищать.
  «Вход не удался в 3:12» — это событие, оно относится в журнал; «облако отклоняет вход» — это состояние.
- **Отвечайте на основе того, что адаптер уже знает.** `getHealth` не запрашивает сервер или устройство. Проверка, которая занимает много времени, выполняется адаптером по его собственному расписанию (например, лицензия раз в сутки), а `getHealth` отвечает на основе того, что было найдено в тот раз.
- **Не сообщайте то, что admin видит сам:** экземпляр, который не работает, потерянное соединение с js-controller,
  `info.connection` = `false`. Это уже есть в состоянии системы; вторая находка только посчитается дважды.
- **Тексты на языке пользователя.** Укажите `title` и `message` на всех языках (как минимум на `{ en, de, ... }` и `en`) или в виде простой строки на языке запроса `lang`. admin показывает язык пользователя, если он есть, иначе английский.
- **В текстах не должно быть секретов.** Каждый пользователь admin видит один и тот же отчёт: никаких паролей, токенов или ключей, в том числе в цитируемом сообщении об ошибке сервера.
- Сохраняйте `check` стабильным между версиями: по нему пользователь отключает определённые виды результатов проверки.

## Пример

Адаптер во время своей обычной работы запоминает, что пошло не так, а `getHealth` лишь передаёт это в результаты проверки:

```ts
/** Set when the cloud rejects the login, reset after a successful one */
private loginRejected = false;
/** End of the license in ms, read once a day from the license server */
private licenseEnd = 0;

private getHealth(lang: ioBroker.Languages): ioBroker.HealthFinding[] {
    const findings: ioBroker.HealthFinding[] = [];
    if (this.loginRejected) {
        findings.push({
            check: 'loginRejected',
            severity: 'error',
            lens: 'running',
            title: { en: 'Login rejected', de: 'Anmeldung abgelehnt' },
            message: {
                en: 'The cloud no longer accepts the login. Enter the password again in the settings.',
                de: 'Die Cloud akzeptiert die Anmeldung nicht mehr. Bitte das Passwort in den Einstellungen neu eingeben.',
            },
            // no link: the settings of the instance
        });
    }
    const days = Math.floor((this.licenseEnd - Date.now()) / 86_400_000);
    if (this.licenseEnd && days < 14) {
        const date = new Date(this.licenseEnd).toLocaleDateString(lang);
        findings.push({
            check: 'licenseExpires',
            severity: days < 0 ? 'error' : 'warning',
            title: { en: 'Licenses that expire soon', de: 'Lizenzen, die bald ablaufen' },
            message:
                days < 0
                    ? { en: `The license expired on ${date}.`, de: `Die Lizenz ist am ${date} abgelaufen.` }
                    : { en: `The license expires on ${date}.`, de: `Die Lizenz läuft am ${date} ab.` },
            link: 'https://example.com/account/licenses',
        });
    }
    return findings;
}
```

В обработчике сообщений (см. [справку по сообщениям](/docs/dev/adapterhelp.md) о всём обработчике):

```ts
case 'getHealth':
    respond(this.getHealth((obj.message as ioBroker.HealthRequest | undefined)?.lang || 'en'));
    break;
```

Для каждого объекта нужен отдельный результат с `subject`. Например, движок скриптов сообщает о каждом остановленном скрипте отдельно: `{ check: 'scriptStopped', subject: 'script.js.Heating', link: '#tab-javascript/script.js.Heating', ... }`. С одинаковым `check` они показываются вместе под одним заголовком, по одной строке на каждый скрипт.

## Попробуйте

- Из скрипта: `sendTo('example.0', 'getHealth', { lang: 'en' }, answer => log(JSON.stringify(answer)));`
- В admin: страница "System health", кнопка "Check again". Результаты появятся в своём разделе, а адаптер со своим значком - в "What Mio checks".

## README и журнал изменений

- Если адаптер отвечает на [`help`](/docs/dev/adapterhelp.md), добавьте `getHealth` в список его команд с `write: false`.
- Журнал изменений, например: `Added the message "getHealth": the system health of admin shows when the login is rejected or the license expires (common.supportedMessages.health)`.

О том, как сам admin проверяет систему и что пользователь может отключить, рассказано в документации admin: [System status in ioBroker Admin](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).