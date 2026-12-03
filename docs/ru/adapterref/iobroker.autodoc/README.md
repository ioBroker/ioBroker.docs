---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodoc/README.md
title: ioBroker.autodoc
hash: uZNsA2IU3LIz1MGFHFoeDGrglSGZ5/iJdbGjSXYdWws=
---
![Логотип](../../../en/adapterref/iobroker.autodoc/admin/autodoc.png)

![Тестирование и выпуск](https://github.com/crunchip77/ioBroker.autodoc/workflows/Test%20and%20Release/badge.svg)

# IoBroker.autodoc
Автоматически генерирует структурированную документацию (HTML, Markdown, JSON) для вашей установки ioBroker - по запросу, по расписанию или при изменении системы.

## Содержание
- [Что это делает](#what-it-does)
- [Установка](#installation)
- [Конфигурация](#configuration)
- [Примеры для копирования и вставки](#copy-paste-examples) ([Mermaid](#mermaid-cookbook-examples) · [JSON](#json-cookbook-snippets) · [CSS](#html-custom-css-examples))
- [Список изменений](#changelog)
- [Лицензия](#license)

## Что это делает
Одна база знаний, три представления. Запуск сканирует адаптеры, хосты, комнаты, функции, скрипты, алиасы и userdata, а вы добавляете то, что ioBroker не может увидеть (питание, сеть, намерения).

| Профиль | Аудитория | Фокус |
| --- | --- | --- |
| **Администратор** | Операторы | Полный архив: экземпляры, хосты, скрипты, обслуживание, диагностика |
| **Пользователь / семья** | Домохозяйство | Тот же дом, понятный язык |
| **Онбординг / гости** | Посетители | Приветствие, QR / последний HTML; **opt-in** (по умолчанию включено). Списки скрытия применяются здесь |

Файлы сохраняются в `/files/autodoc.<instance>/` (последний HTML и ротируемые `.md` / `.html` / `.json`). Необязательные уведомления и **ИИ, включаемый по желанию** (Admin **System → AI**) могут дополнить текст.

- Отдельный HTML-файл для каждого профиля (поиск, тёмная тема, адаптивная верстка)
- Экспорт в Markdown и JSON с настраиваемой ротацией
- Подсказки по обслуживанию (оценка настройки учитывает только тексты и базовый URL; сканирование указано отдельно; отключённые экземпляры учитываются как инвентарь и не штрафуются)
- Family HTML описывает комнаты из скана без текстовых заметок; дополнительный текст о доме необязателен
- Admin UI: **EN / DE / FR** полностью; остальные локали используют английский, пока не переведены ([CONTRIBUTING](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#admin-ui-translations-i18n)). Сгенерированные формулировки следуют настройке **Documentation language**
- Необязательный ИИ через Admin **System → AI** - строгое добровольное включение (Off, пока вы не выберете System-KI)

## Установка
1. Откройте **[ioBroker Admin](https://www.iobroker.net/#en/documentation)** и установите ** `iobroker.autodoc` ** из списка адаптеров.
2. Официальный индекс: **[ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories)** (**latest**).

**Требования**

- **Node.js** ≥ 22 (`package.json` → `engines`)
- **ioBroker.js-controller** ≥ 7.2.5 (`io-package.json` → `common.dependencies`)
- **ioBroker Admin** ≥ 8.0.0 (`common.globalDependencies`) - jsonConfig плюс компоновка разделов на React (`guiApi` 2)

Никакие другие адаптеры не требуются. Необязательно: адаптер **web**, чтобы открывать созданные файлы вне файлового браузера Admin. Для **PDF** требуется необязательный `puppeteer` в каталоге адаптера - см. [Необязательный экспорт в PDF](#optional-pdf-export-puppeteer).

**Руководства:** [обзор для операторов (EN)](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.md) · [немецкая вики по конфигурации](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md) (вкладки, скриншоты, демонстрационный сценарий).

## Конфигурация
Настройте экземпляр в **ioBroker Admin** в зависимости от задачи:

| Вкладка | Задача |
| --- | --- |
| **Generate** | Язык, когда запускать, фокус Markdown, переключатель guest-HTML, HTML-ссылки после запуска. Карточка форума, фильтры, базовый URL для QR, PDF в разделе **More settings** |
| **Домашние знания** | Необязательный плейбук и заметки (помимо ioBroker), Mermaid. System-KI может составлять короткие строки для применения - но не списки скрытия |
| **Гости** | Только если гостевой HTML включён: скрывать комнаты/адаптеры, главы для гостей |
| **Внешний вид** | Тема, главы Admin/family, дополнительный Markdown |
| **Дополнительно** | Необязательные уведомления и System AI |

Генерация: по кнопке, при запуске, по таймеру или после изменений в адаптере (с задержкой).

Необязательная строка **why**: **Объекты** → объект → вкладка **AutoDoc** (jsonCustom) - одно короткое предложение. Примечания экземпляра по **комнате / адаптеру / функции** в разделе *Домашние знания* остаются запасным вариантом, если у объекта нет примечания на вкладке. Userdata и алиасы показывают это примечание в HTML-таблицах.

### Обзор экземпляра документации
**Язык документации** (вкладка Generate) задаёт заголовки и фиксированные формулировки во **всех HTML-профилях** и в Markdown. Строки сводки сравнения инвентаря и **changelog** при каждой регенерации выводятся на этом языке: ранее сохранённые записи changelog отображаются на **текущем** языке экспорта.

**Generate → What to include & limits → Hide "changes since last run"** удаляет только жёлтый блок с изменениями в HTML/Markdown для **Admin**. HTML для changelog, **family** и guest остаётся без изменений. Профиль **family** добавляет короткое бытовое предложение, если найдено хотя бы одно изменение в инвентаре (при первом запуске это пропускается). В профиле **Guests** такого уведомления нет.

| Состояние | Роль |
| --- | --- |
| `action.generate` | Запуск документации |
| `info.lastGeneration` / `info.nextGeneration` | Последний / следующий запуск |
| `info.htmlUrlAdmin` / `info.htmlUrlUser` / `info.htmlUrlOnboarding` | Последние HTML-ссылки |
| `info.templateVersion` | Согласованность HTML-шаблона и рендерера |
| `info.forumCardPlain` | Простой текст «системной карточки» для форумов (обновляется при генерации) |
| `documentation.exportHashes` | Хеш SHA-256 последних MD / JSON / Admin HTML; хеши PDF объединяются после шага PDF |
| `documentation.markdown` / `.html` / `.json` | **Только короткие заполнители** - полный текст находится в `/files/` |
| `documentation.markdown` / `.html` / `.json` | **Только короткие заглушки** - полный текст находится в `/files/` |

** `sendTo` (скрипты / MCP / Admin assistant)** - экземпляр `autodoc.0`, callback получает объект, если не указано иное:

| Команда | Результат |
| --- | --- |
| `getContextPack` | `{ result: 'ok', pack }` из `autodoc-context.json` или `{ result: 'error', error: 'not_generated' \| 'invalid' }` |
| `getRoomBrief` | необязательная полезная нагрузка `Wohnzimmer` или `{ room: 'Wohnzimmer' }` → `{ result, query, items }` |
| `getForumCard` | **string** (простой текст для форума; jsonConfig) |
| `generateNow` | `{ result: 'ok' }` или `{ result: 'error', error: 'forbidden' }`, если задано `obj.user` и у этого пользователя нет группы **object.write**. Нет `user` (старый контроллер / скрипт / адаптер) → то же, что и раньше |
| `getStatus` | `{ text, lastGeneration, nextGeneration, lastTrigger, running, htmlUrlAdmin, htmlUrlUser, htmlUrlOnboarding }` (`text` - это старая однострочная строка) |
| `getPickNames` | `{ result, rooms, functions, adapters }` для автодополнения в Admin |
| `suggestHouseNotes` | `{ result, suggestions }` черновики из System-KI + последний контекстный пакет; не сохраняет. `{ result: 'error', error: 'ai_off' \| 'no_pack' \| 'empty' \| 'failed' }` |
| `help` | `{ help, commands: [{ command, write }] }` для ассистентов (js-controller 8 читает `supportedMessages.help`; 7.2.5 по-прежнему отвечает на команду) |
| `cancelScriptSourceAi` | как и раньше |
| `cancelScriptSourceAi` | как и раньше |

### Медиа, Redis и хранение состояний (кратко)
- Канонические экспорты находятся в ** `/files/autodoc.<instance>/` ** и **перезаписываются** при каждом запуске.
- Полный текст в формате Markdown, JSON и Admin HTML доступен **только** в каталоге `/files/` (`autodoc-latest.*`, HTML профиля). Скрипты, которым нужен полный текст, должны читать `/files/` или `info.htmlUrl*`.
- **Не** сохраняйте большие фотографии или blob-объекты как значения состояний в объектной базе данных - **особенно в Redis**. Используйте внешние URL-адреса или небольшой встроенный SVG.

### Публичный базовый URL
HTML онбординга содержит QR-код и **Копировать ссылку**. Оба указывают на `/files/autodoc.<instance>/autodoc-onboarding.html`, с префиксом **Базовый URL ioBroker** (**Расширенные** → *Базовый URL ioBroker (необязательно)*).

- Используйте URL, который вы открываете в браузере (схема, хост, порт при необходимости), **без завершающего слеша**. Примеры: `https://home.example.com:8081`, `http://192.168.1.10:8081`.
- Пусто или неверно → гости получают нерабочую ссылку или ссылку только для локальной сети. Сгенерируйте ссылку заново после изменения.

### Необязательный экспорт файловой системы (Docker / NAS)
**Путь экспорта в файловую систему** записывает три HTML-профиля в реальный каталог (в дополнение к `/files/…`). В **Docker** смонтируйте папку хоста в контейнер и укажите путь **внутри контейнера** (а не путь на хосте Unraid). См. подсказку к полю в Admin.

### Необязательный экспорт в PDF (Puppeteer)
**По возможности:** после успешного запуска создайте `autodoc-admin.pdf`, `autodoc-user.pdf` и `autodoc-onboarding.pdf` из HTML в `/files/` (безголовый Chromium через необязательный ** `puppeteer` ** - той же основной версии, что и ** `@mermaid-js/mermaid-cli` **). Включите **Generate PDF after each documentation run** в разделе **Advanced** или запустите `action.exportPdf`. PDF-файлы сохраняются в `/files/autodoc.<instance>/` и в путь экспорта на файловой системе, если он задан.

Встроенный SVG Mermaid (когда выполняется `mmdc`) печатается офлайн; клиентский Mermaid с jsDelivr по-прежнему требует интернета при создании PDF. Без Chromium PDF пропускается с записью в лог - HTML и Markdown всё равно формируются.

### Подсказки для контекста ИИ (гость против резидента)
**Подсказки контекста ИИ** передаются только в промпт LLM и **не** выводятся в документации. Для **онбординга гостей** используйте бытовые факты: IT- и проектные формулировки могут просачиваться в текст как жаргон, поэтому защитный шаг заменяет этот блок ИИ нейтральным текстом для гостя. Профиль **резидента / семьи** этому ограничению не подчиняется. Настройка выполняется на вкладке **AI** после выбора **System-KI** (Admin → System → AI).

## Примеры для копирования и вставки
Идентификаторы полей и синтаксис: [Mermaid](#mermaid-cookbook-examples) · [Массивы JSON](#json-cookbook-snippets) · [Пользовательский CSS](#html-custom-css-examples).

<h3 id="mermaid-cookbook-examples">Примеры из кулинарной книги Mermaid</h3>

Включите **Include Mermaid diagram in documentation**, затем вставьте код в поле **Mermaid diagram** (`manualMermaidDiagram`). Используйте **обычные переводы строк** внутри поля (без HTML). Предпочтительно использовать ** `flowchart LR` **, чтобы широкие диаграммы помещались на HTML-странице. Очень большие графы трудно читать, поэтому при необходимости разбейте концепции на отдельные диаграммы.

**Встроенный SVG:** если ** `@mermaid-js/mermaid-cli` ** установлен в каталоге адаптера и генерация прошла успешно, диаграммы становятся встроенным SVG в HTML (удобно для работы офлайн и для PDF). Если встраивание не удалось или CLI отсутствует, экспорт сохраняет блок `<pre class="mermaid">`, а браузер может загрузить Mermaid с jsDelivr. См. **Необязательный экспорт в PDF** и ** `docs/user-guide` ** («Необязательный Mermaid CLI»).

Минимальный обзор слева направо:

```text
flowchart LR
  Internet([Internet]) --> Router[Router]
  Router --> ioB(ioBroker host)
  ioB --> Heating[Heating adapters]
  ioB --> Lights[Lights / rooms]
```

Небольшой **подграф** (группировка связанных узлов):

```text
flowchart LR
  subgraph LAN["Home LAN"]
    A[js-controller] --> B[javascript.0]
    A --> C[other instances]
  end
```

**Советы**

- Используйте только **поддерживаемые** конструкции Mermaid, которые вы уже видели в работе в других местах; экзотические директивы могут сломать `mmdc`.
- Mermaid включается по выбору: включите **Include Mermaid diagram in documentation**, затем вставьте исходный код. Скрыть диаграмму можно с помощью идентификатора главы ** `mermaid` **. В **Admin** диаграмма находится в ** `manual` **, а в **Onboarding** - в области приветствия.

<h3 id="json-cookbook-snippets">Примеры JSON из сборника рецептов</h3>

Admin хранит эти поля как **строки**; содержимое должно быть **корректным JSON** (`"` для ключей и строк, без завершающих запятых). Пустой список означает значения по умолчанию: используйте ** `[]` **, если не хотите переопределять порядок или что-либо скрывать.

Немецкая **страница сценария** («скрыть сначала против изменения порядка», пошаговое руководство для копирования и вставки, привязанное к шагу 6): [`README.de.md` - Wiki - Шаг 6](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook) (`docs/user-guide/`).

**Допустимые идентификаторы глав** берутся из адаптера (`lib/docTemplateConfig.js`):

| Профиль | Поля сортировки | Скрытые поля | Примечания |
| --- | --- | --- | --- |
| Admin | `adminChapterOrderJson` | `adminHiddenChaptersJson` | Порядок по умолчанию: `manual`, `system`, …, `appendices`. Owner Mermaid (опционально) входит в ** `manual` **. |
| Онбординг | `onboardingChapterOrderJson` | `onboardingHiddenChaptersJson` | Ключи включают `welcome`, `quickstart`, `tips`, `guestHelp`, `stats`, `ai`, `capabilities`, `mermaid`, `rooms`, `routines`, `ownerPlaybook`, `automations`, `adapters`, `custom`, `hint`, `system`, `manual`. |
| Онбординг | `onboardingChapterOrderJson` | `onboardingHiddenChaptersJson` | Ключи включают `welcome`, `quickstart`, `tips`, `guestHelp`, `stats`, `ai`, `capabilities`, `mermaid`, `rooms`, `routines`, `ownerPlaybook`, `automations`, `adapters`, `custom`, `hint`, `system`, `manual`. |

**Изменить порядок Admin** - поместить обзор системы сразу после контекста руководства:

```json
["manual", "system", "adapters", "rooms", "automationOverview", "scripts", "schedule", "userdata", "aliases", "maintenance", "diagnosis", "troubleshooting", "custom", "changelog", "appendices"]
```

**Скрыть** журнал изменений и приложения Admin:

```json
["changelog", "appendices"]
```

**Скрыть главу «Пользовательские скрипты»:**

```json
["scripts"]
```

**Переупорядочивание User** - поднимите `system` выше, сразу после rooms (полный список ключей, те же id, что и в порядке по умолчанию, во всём остальном):

```json
["manual", "guestHelp", "ai", "atAGlance", "rooms", "system", "scripts", "routines", "ownerPlaybook", "mermaid", "adapters", "custom", "troubleshooting"]
```

**Пользовательские главы Markdown** (`customDocSectionsJson`) - массив объектов с ** `title` **, ** `body` ** (или ** `bodyMarkdown` **), необязательным ** `profiles` ** (`"admin"` | `"user"` | `"onboarding"`). Не указывайте ** `profiles` **, чтобы главы отображались во **всех** профилях.

```json
[
  {
    "title": "Emergency contacts",
    "body": "## Numbers\n- **Repair:** …\n- **Utility:** …",
    "profiles": ["user", "onboarding"]
  },
  {
    "title": "Operator notes",
    "body": "## Rack layout\nShort **Markdown** only; keep secrets out.",
    "profiles": ["admin"]
  }
]
```

Максимум **12** разделов; очень длинные тексты обрезаются при генерации.

<h3 id="html-custom-css-examples">Примеры пользовательского CSS для HTML</h3>

В разделе **Admin → HTML export & extra sections** параметры **Font stack** (`htmlFontStack`) и **Extra CSS** (`htmlExtraCss`) изменяют только **экспортированный HTML** (но не Markdown). Рендерер оборачивает страницы в `lib/htmlRenderer.js` (`wrapPage`): ссылки боковой панели находятся внутри ** `nav ul li a` **, за разметку отвечают ** `#layout` **, ** `nav` ** и ** `main` **. Если нужен селектор, изучите сгенерированный HTML.

**Стек шрифтов:** один CSS-список `font-family` (опасные символы `< > { }` удаляются). Пример для вставки:

```css
"Source Serif 4", Georgia, serif
```

**Дополнительный CSS:** добавляйте короткие правила после встроенной таблицы стилей. Предпочтительно используйте **существующие токены палитры** (`var(--link)`, `var(--nav-bg)`, `var(--border)`, `var(--surface)`, … из блоков `:root` / `body.dark`); ** `htmlThemePreset` ** переключает их через классы `html.autodoc-preset-*`. Отдельного токена `--accent` в `:root` нет (некоторые компоненты используют `var(--accent, #0066cc)` только как **локальный** запасной вариант).

Стартовый фрагмент, который можно вставить в **Extra CSS**:

```css
nav { width: 260px; }
nav ul li a:hover { opacity: 0.92; }
h2 { border-bottom-color: var(--link); }
```

**Участие в разработке:** см. [`CONTRIBUTING.md`](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md).

## Changelog

**Admin `common.news`** in `io-package.json` lists only versions **published on npm** (Adapter Checker **E2004**). The detailed sections below are the **user-facing** changelog (Git-era releases plus npm); older entries are in `CHANGELOG_OLD.md`.

### 0.10.0 (2026-11-30)

Minor after **0.9.48**: job-based Admin tabs, optional guest HTML, System-KI only, and clearer first-run / family docs.

- **Mermaid:** removed auto host topology (`autoMermaidHostGraph`). Manual diagram is **opt-in** (`enableManualMermaid`); existing instances that already have diagram text keep it until they turn the option off. `io-package.json` no longer defaults the flag to `false` (that would wipe diagrams on Git/npm upgrade).
- **Context-Pack:** each generate writes compact `autodoc-context.json` under `/files/` (inventory, delta, rooms, forum card, maintenance gaps). Full model stays `autodoc-latest.json`.
- **`sendTo`:** `help` (English command list for assistants), `getContextPack`, `getExportMeta`, `getRoomBrief`, `generateNow`, `getStatus`, `getForumCard`, `getPickNames`, `suggestHouseNotes`. `generateNow` needs group **object.write** when the controller sets `obj.user`. js-controller minimum **≥ 7.2.5**. `common.supportedMessages.help` is for js-controller 8 agents; 7.2.5 ignores the flag.
- **Admin React:** instance tabs by job (Generate / home knowledge / guests / appearance / extra). Guest HTML is a switch (default on); when off, that file is not written and the Guests tab is hidden. The profile dropdown is **Markdown focus** only (Admin/Family HTML always). jsonConfig shell, Admin 8, same native keys.
- **Home knowledge:** optional **function notes** (`enum.functions`, same table as room/adapter). No hide-by-function. Room/function/adapter names type-ahead via `sendTo getPickNames` (free text still allowed).
- **system.ai:** instance AI is **Off** or **System-KI** (`aiCredentialType: system`) via `@iobroker/ai-core`. Provider, model and key come only from Admin → System → AI. Leftover instance `aiProvider` / `aiModel` are ignored (no silent inherit). Optional instance timeout only (batch generate).
- **Script KI:** opt-in summaries prefer **comments / `common.desc`**; full `common.source` only when that intent is thin. Blockly/Rules: name only.
- **Devices:** room cards use Device Manager / type-detector kinds (`rgb`, `blind`, …) when present; otherwise ChannelDetector on the channel. Enum membership is unchanged.
- **Object AutoDoc tab:** optional one-line owner note (Objects → AutoDoc). Instance **roomNotes** / **adapterNotes** stay as fallback. Userdata and aliases show the note in the HTML tables. **Emergency short lines** in *My documentation* are a list (add rows), not four fixed fields.
- **Honest gaps:** Admin lists empty rooms and notes that do not match ioBroker; family sees empty rooms in plain language. Enabled instances show `alive`/`connected` when those states exist. Family names rule-engine adapters (scenes/Node-RED) without listing flows. Guest HTML gets one sentence only after **five or more** inventory changes.
- **Setup score:** Admin maintenance percentage is **setup only** (texts / base URL). Scan is pass/fail without mixing into the number; extra hints (diagram, custom chapter, devices in rooms) are unscored; AI is never required.
- **Easier first run:** Generate tab shows the three HTML links after a run; forum/PDF stay under More settings. Family (and guest) room pages add a scan sentence without notes. Optional **System-KI** drafts house-knowledge lines (`sendTo suggestHouseNotes`); Apply then instance Save.

### 0.9.48 (2026-09-22)

- **Admin — Automation overview:** New **Automatisierung im Überblick** chapter collects time-based JavaScript CRON, ioBroker schedule objects, adapter schedule/restart CRON, and a transparent “what AutoDoc cannot list as a schedule” summary for Blockly/subscribe/rule-engine limits.
- **User / Onboarding — automation clarity:** Family docs now keep automation summaries readable even when Blockly/scripts have no `common.desc`; Quick Start counts active JavaScript automations without exposing technical script names to guests.
- **Rooms and functions:** User/Admin exports resolve room/function members through the ioBroker object hierarchy (State → Channel → Device), deduplicate common POWER/state duplicates, show better device names, and list **functions** with per-function devices like the room device hierarchy.
- **HTML UX polish:** Connected systems, host topology, manual Mermaid diagrams, and function sections are collapsible where they would otherwise dominate the page; disclosure arrows use a more consistent muted style. Room notes now live in expanded room details instead of the compact Admin room table.
- **Mermaid / offline SVG:** `@mermaid-js/mermaid-cli` bumped to 11.16.0; logs now point more clearly at missing Chromium libraries, and `scripts/install-chromium-deps-linux.sh` documents Linux/buanet package hints. Renderer marker: `2026.09.22.9`.

### 0.9.47 (2026-09-20)

- **Repository checker (#60):** Maintainer contact email (E4052); README **`## License`** links to [`LICENSE`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/LICENSE) (E6034)
- **CI:** Node.js **26.x** added to adapter test matrix (W3026)
- **Release / provenance:** npm publish via GitHub Actions **`deploy`** job (Trusted Publishing) — fixes missing attestations from workstation **0.9.46** (E2008)
- **Dependencies:** `@tsconfig/node22`, `@iobroker/adapter-core` bumps (Dependabot)
- **Docs:** Maintainer notes for latest re-listing, stable deferred (#54), platform reconnaissance
- **Runtime:** no adapter behavior changes

### 0.9.46 (2026-06-28)

- (mcm1957) `info.summary` state now outputs English text by default
- (mcm1957) Periodic documentation generation switched from `setInterval` to `setTimeout`-at-end — prevents overlapping runs
- (mcm1957) `autoGenerateInterval` code-level minimum clamp of 0.1 h with warning log
- (mcm1957) README: GitHub install instruction removed (E6013)
- (fix) `common.news` 0.9.37 / 0.9.38 / 0.9.44 translated into es, it, nl, pl, pt, ru, uk, zh-cn (E1144)
- (fix) `admin` minimum version bumped to `>=7.8.23`

### 0.9.45 (2026-06-18)

- **ioBroker conformance — object structure:** Added channel parent objects (`action`, `documentation`, `info`, `versioning`) to `instanceObjects` in `io-package.json` — required by ioBroker object checker (E3009) for **ioBroker.repositories** review.
- **ioBroker conformance — timers:** `adapter.delay()` (ioBroker base class) for AI retry delays; `window.setTimeout` / `globalThis.setTimeout` in browser-side and utility code — no bare `setTimeout` in adapter runtime (E5005/W5004 fixes).
- **i18n:** All 10 supported languages translated via `@iobroker/adapter-dev` (Google Translate); `de` and `fr` remain manually maintained. Missing keys synced across all locales.
- **Dependencies:** `@iobroker/adapter-core` → 3.4.1, `cytoscape` → 3.34.0.

### 0.9.44 (2026-05-14)

- **Chapter JSON & logs:** Each documentation run evaluates Admin/User/Onboarding chapter order and hide JSON. **English** adapter **`warn`** lines report invalid JSON shape, **unknown** chapter ids, and **duplicate** ids, with a pointer to the **[German user guide — JSON cookbook](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook)**. Identical warning **lines** are **deduplicated** per adapter **log** reference (process lifetime). Values read only from **legacy** native keys are labeled **`…Json via native …`** in the log. **`lib/chapterConfigWarnings.js`**; wired from **`DocumentModel.buildDocumentModel`**. **`EXTRA_HIDDEN_CHAPTER_IDS`** exported from **`docTemplateConfig`** for hide-list validation.
- **Admin i18n:** Extended **`?`** help for the six chapter order/hide JSON fields (log + GitHub links under **Which chapters to show (per profile)**) — **DE/FR** translated, **EN** + other locales as fallbacks.
- **Quick Start (5.x.2):** Room highlight **`HIGHLIGHT_CATEGORY_RANK`** extended (**`leak`**, **`co2`**, **`valve`**, **`weather`**, **`sensor`**, …); function areas with equal **member count** tie-break by **name**.
- **HTML template:** **`RENDERER_VERSION`** in **`lib/htmlRenderer.js`** bumped so instances that skip “generate on start” still **regenerate once** after the adapter update (**`info.templateVersion`** vs renderer marker).
- **Docs maintainer:** **`docs/user-guide/assets/SCREENSHOTS.md`** notes that tooltip-only changes often need **no** new PNG.

### 0.9.43 (2026-05-13)

- **Admin / Adapter Checker:** **`common.news`** lists only semver versions that exist as tarballs on **npm** (ioBroker Adapter Checker **E2004**). Removed **`news`** keys **0.9.39**, **0.9.40**, and **0.9.41** — those bumps never shipped to the registry between **0.9.38** and **0.9.42**. Full narrative for **0.9.41–0.9.39** is kept in **`CHANGELOG_OLD.md`** (README changelog window matches the **`common.news`** version set).
- **`common.news` copy:** **0.9.42** admin news now compares against **0.9.38** (last npm release before **0.9.42**).
- **Runtime:** unchanged.

## License

MIT License

Copyright (c) 2026 crunchip77 <crunchip77@gmail.com>

The complete license text is in the [LICENSE](https://github.com/crunchip77/ioBroker.autodoc/blob/main/LICENSE) file.