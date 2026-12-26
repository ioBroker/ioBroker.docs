---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodoc/TODO.md
title: AutoDoc - TODO
hash: JDHwwW2uLFrTDkdNiTHD3S6rddcRPcW1GHUjyu/jf8U=
---
# AutoDoc - TODO

Рабочий список: **открытое сверху**, выполненное только в виде краткого обзора. **Причины** и архитектура: [PLAN.md](/#/docs/adapterref/iobroker.autodoc/PLAN.md). **Changelog для пользователей:** [README.md](/#/adapters/autodoc). **Детали релиза и checker:** [CONTRIBUTING.md](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md).

Стенд **2026-12-23**, npm ** `0.10.0` ** (`main` ** `518d4f5` **, Provenance через CI). Следующие контрольные точки проверки (**E1144**, **W0069**) включить в следующий **релиз npm**, отдельный релиз только ради них не выпускать.

| Датей                                                                      | Ролле                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------ |
| **TODO.md**                                                                | Чекбоксы, актуальные issues/PR, следующие пакеты |
| **[PLAN.md](/#/docs/adapterref/iobroker.autodoc/PLAN.md)**                 | Видение, решения, архитектура, идеи              |
| **[README.md](/#/adapters/autodoc)**                                       | Пользователи + Changelog                         |
| **[CONTRIBUTING.md](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md)** | Порядок релизов, коды checker, Dependabot        |

---

## Inhaltsverzeichnis

1. [Открыто - обзор](#offen-ueberblick)
2. [Процесс: списки, бот, PR](#prozess)
3. [Платформа и остальное](#naechste-features)
4. [Отложено](#zurueckgestellt)
5. [Опционально](#optional)
6. [Намеренно опущено](#bewusst-weggelassen)
7. [Выполнено (кратко)](#erledigt)

---

<a id="offen-ueberblick"></a>

## 1. Открыто - обзор

| Тема                                               | Статус                                                                                                         | Где                                                                                                       |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **npm** `iobroker.autodoc` **0.10.0** + Provenance | ✅                                                                                                              | Чек-лист релиза CONTRIBUTING                                                                              |
| Список **latest** (`sources-dist.json`)            | ✅ Запись ** `autodoc` ** есть                                                                                    | без воспроизведения W4001                                                                                 |
| Список **stable**                                  | ⬜ отложено (слишком мало тестировщиков)                                                                        | [#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74) - **не** закрывать вручную                |
| **Бот checker**                                    | 🟡 Повторная проверка **2026-12-04**; намеренно **W5042** + **S4047**; **E1144**/**W0069** с следующим релизом | [#65](https://github.com/crunchip77/ioBroker.autodoc/issues/65) - **не** закрывать                        |
| ** `pull_request_target` **                          | ✅ Workflow `pull_request`                                                                                      | [#66](https://github.com/crunchip77/ioBroker.autodoc/issues/66)                                           |
| **Bot-PR: авто-слияние Dependabot**                | ✅ слит                                                                                                         | [PR #75](https://github.com/crunchip77/ioBroker.autodoc/pull/75)                                          |
| **Dependabot** mermaid-cli 11.17.1                 | ✅ слит                                                                                                         | [PR #83](https://github.com/crunchip77/ioBroker.autodoc/pull/83)                                          |
| **Dependabot** 2026-12-23 (`main`/`dev`)           | ✅ #85–#93 + псевдоним Types **8.x**                                                                            | [§ 2](#prozess)                                                                                           |
| ** `main`-слияние**                                 | ✅ ** `518d4f5` ** (после 0.10.0, без npm)                                                                        | далее на ** `dev` **                                                                                        |
| **Платформа** 1–8                                  | ✅ проверенное состояние                                                                                        | [§ 3.1](#plattform-2026-11), [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#plattform-ki-mcp-2026-11) |
| **Экземпляр React**                                | 🟡 Вкладки работают; переключение ждёт административного `react`                                               | [§ 3.2](#admin-react)                                                                                     |
| **UI экземпляров после задач**                     | ✅ 1–9                                                                                                          | [§ 3.5](#instanz-ui-jobs), [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#doku-modell-ui-2026-11-30)  |
| **js-controller 8 / мин. 7.2.5**                   | 🟡 Мин. задан; `help` есть; остальное 8.x                                                                      | [§ 3.3](#js-controller-8)                                                                                 |
| **CI `@iobroker/testing` **                         | ✅ **6.3.6** на `dev` и `main`                                                                                  | [§ 3.4](#iobroker-testing-ci)                                                                             |
| **Backup / скрипт ИИ B**                           | ⬜ намеренно позже                                                                                              | [§ 4](#zurueckgestellt)                                                                                   |
| **DnD глав**                                       | ✅ в `ChapterLayout`                                                                                            | [PLAN Custom Templates](/#/docs/adapterref/iobroker.autodoc/PLAN.md#custom-templates-detail)              |

---

<a id="prozess"></a>

## 2. Процесс: списки, бот, PR

> **Правило:** issues от бота - **не** список функций. Каждое сообщение оценивать отдельно. Коды и исключения: **CONTRIBUTING**. Идеи продукта остаются в PLAN/TODO, их не нужно дублировать как GitHub-issue (кроме реальных багов и тикетов пользователей).

### Списки (`ioBroker.repositories`)

- [x] **latest:** `autodoc` находится в [`sources-dist.json`](https://github.com/ioBroker/ioBroker.repositories/blob/master/sources-dist.json) (состояние 2026-11-28). История: PR **#5978** слит, на время снова удалён (checker помечал как «новый»), **снова на месте**.
- [ ] **stable:** только при достаточном количестве тестировщиков. Актуальный тикет бота: **[#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74)** (0.9.48). **[#54](https://github.com/crunchip77/ioBroker.autodoc/issues/54)** - **выполнен/устарел** (0.9.46). Текст бота: **issue не закрывать** - иначе появится новый; обоснование как **комментарий**.
- [ ] Новый PR **latest** только если запись **действительно отсутствует**. Тогда ожидать checker **W4001**, а не «несмотря на старое слияние».

### Бот ioBroker (checker / сервис)

Открыто:

- [ ] **[#65](https://github.com/crunchip77/ioBroker.autodoc/issues/65)** Повторная проверка **2026-12-04** (`npm` **0.10.0**). Бот: **W2002** / **W2004** / **W8005** выполнено. **Не** закрывать. Осталось:
  - **W5042** `puppeteer`: **намеренно** `optionalDependencies` ([CONTRIBUTING](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#optional-puppeteer-mermaid-cli)).
  - **S4047** = **stable** - как [#74](#prozess).
  - **E1144** / **W0069** — с следующим **релизом npm** ([`package.json`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/package.json), [`io-package.json`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/io-package.json)).
  - **W5606** / jsonConfig-**W5507**/**W5612** — намеренно / косметика; обязательного исправления нет.
- [x] **[#66](https://github.com/crunchip77/ioBroker.autodoc/issues/66)** `pull_request_target` - выполнено с PR **#75**.

После исправлений: в issue ** `@iobroker-bot recheck` ** или ** `recreate` **. Issues **не** закрывать «пустыми», чтобы привести список в порядок.

### Dependabot / PR бота

- [x] [PR #75](https://github.com/crunchip77/ioBroker.autodoc/pull/75) - авто-слияние / `pull_request` (преемник **#67**).
- [x] [PR #83](https://github.com/crunchip77/ioBroker.autodoc/pull/83) - `mermaid-cli` **11.16.0 → 11.17.1**.
- [x] Dependabot **2026-12-23** на `main`, затем `dev`/`main` ** `518d4f5` **: [#86](https://github.com/crunchip77/ioBroker.autodoc/pull/86) `devtools-protocol`, [#87](https://github.com/crunchip77/ioBroker.autodoc/pull/87) `markdown-it`, [#88](https://github.com/crunchip77/ioBroker.autodoc/pull/88) `cytoscape`, [#89](https://github.com/crunchip77/ioBroker.autodoc/pull/89) `@types/node`, [#91](https://github.com/crunchip77/ioBroker.autodoc/pull/91) `@tsconfig/node22`, [#92](https://github.com/crunchip77/ioBroker.autodoc/pull/92) `@iobroker/testing` **6.3.6**, [#93](https://github.com/crunchip77/ioBroker.autodoc/pull/93) `dev-server` **0.9.2**, [#90](https://github.com/crunchip77/ioBroker.autodoc/pull/90) `adapter-dev` **2.0.0**, [#85](https://github.com/crunchip77/ioBroker.autodoc/pull/85) `@iobroker/types` **8.0.0**. Псевдонимы `@types/iobroker` и `src-admin` на **8.x**.
- [ ] **[#84](https://github.com/crunchip77/ioBroker.autodoc/issues/84)** обновление testing — пакет **6.3.6**; issue остаётся открытым, пока бот его не закроет.
- Мажорные обновления **mermaid-cli 12** / **puppeteer 25:** закрывать или игнорировать, пока [CONTRIBUTING — Peer-Lock](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#optional-puppeteer-mermaid-cli) не будет намеренно снят (уже сделано: PR **#73**, **#80**).

Feature-PR: коротко, только diff — [.cursor/rules/concise-pr-and-comments.mdc](https://github.com/crunchip77/ioBroker.autodoc/blob/main/.cursor/rules/concise-pr-and-comments.mdc). Работа ведётся в ** `dev` **.

### Релиз (каждый npm)

Полный порядок: [CONTRIBUTING — чек-лист мейнтейнера](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#maintainer-checklist-release-order). Коротко: тесты → `main` → тег/`deploy` (Provenance) → GitHub Release → синхронизация `dev`. **Одного `npm publish` недостаточно.**

- [x] Trusted Publishing / **E2008** начиная с **0.9.48**
- [x] Паритет npm/GitHub **0.10.0** (повторная проверка 2026-12-04); **W5042** остаётся задокументированным

---

<a id="naechste-features"></a>

## 3. Платформа и остальное

**3.1** (пакеты 1–8) - это **проверенное состояние** для `main`. Открыто только переключение и поля controller 8. Обоснование: [PLAN — Plattform](/#/docs/adapterref/iobroker.autodoc/PLAN.md#plattform-ki-mcp-2026-11). **Не создавать:** собственный MCP-сервер, второй чат-UI.

<a id="plattform-2026-11"></a>

### 3.1 Подключение к платформе

- [x] **1 - Context-Pack** - `autodoc-context.json` в `/files/` (краткий инвентарь, дельта, краткое описание комнат и гостей, карточка форума, пробелы). `autodoc-latest.json` остаётся полной моделью.
- [x] **2 - `sendTo`-API** - `getContextPack`, `getExportMeta`, `getRoomBrief` (наряду с `generateNow` / `cancelScriptSourceAi` / `getStatus` / `getForumCard`).
- [x] **3 - `sendTo`-Отправитель** - `generateNow` только при групповом праве **object.write** (`obj.user`). Минимальная версия js-controller **≥ 7.2.5**.
- [x] **4 - React-экземпляр (первый этап)** - `InstanceConfig`-вкладки; оболочка jsonConfig. Остальное см. [§ 3.2](#admin-react).
- [x] **5 — ИИ через `system.ai` / `@iobroker/ai-core` ** — только Aus | System-ИИ. AutoDoc остаётся пакетной документацией. (`@iobroker/ai-gui` / переключение отдельно)
- [x] **6 - ИИ для скриптов** - сначала комментарий/`common.desc`; `common.source` только для пробелов. Blockly/Rules - только название. Вариант B по-прежнему хранится в резервной копии.
- [x] **7 - Устройства** - Device Manager (`common.role` на канале) / `@iobroker/type-detector` **Best Effort**; перечисления (enums) сохраняют членство.
- [x] **8 — `common.custom.autodoc` ** — вкладка объекта админки (jsonCustom `autodoc.N`); `roomNotes`/`adapterNotes` остаются запасным вариантом. Короткие аварийные строки оформить списком с **+**. Userdata/псевдонимы: примечание в столбце описания.

<a id="admin-react"></a>

### 3.2 Admin-UI - React _(целевой вид)_

jsonConfig остаётся текущим UI до Cutover. [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#admin-ui-react-zielbild).

- [x] Представление экземпляра в React (вкладки, как сегодня) - `InstanceConfig`, jsonConfig только оболочка + скрытые native-поля
- [x] Списки глав в jsonConfig (`type: custom`, Admin 8 `guiApi: 2`) - порядок и видимость без текстовых полей JSON; `native` остаётся строкой JSON
- [x] Пользовательские разделы Markdown в виде формы (та же JSON-строка в `native`)
- [ ] Cutover: `adminUI.config` остаётся `json` (Admin не знает `react`); native-ключи прежние, главы по-прежнему строки JSON
- [x] `@iobroker/ai-gui` **не** подключать - пакет представляет собой **Editor-Chat** (Admin/javascript/vis-2), а не форму учётных данных. AutoDoc остаётся пакетной документацией (PLAN: второго чата нет). Доступ: `system.ai`.
- [x] Статус Generate в jsonConfig (`type: custom`) - экземпляр через `sendTo`, а не жёстко `autodoc.0`
- [x] Заметки по адаптерам и комнатам и списки скрытия в jsonConfig (`type: custom`) - те же native-массивы
- [x] HTML-шрифт/CSS как виджет React (предпросмотр + пресеты; `htmlFontStack` / `htmlExtraCss`)
- [x] Вкладка «Моя документация»: проект/гости/Mermaid/краткие строки как `ManualDocs` (те же native-поля)
- [x] Вкладка «Расширенные»: фильтр/URL/оценка/PDF как `AdvancedSettings`
- [x] Остальные вкладки экземпляра как пользовательские виджеты (Basic, карточка форума, оформление HTML, Notify, ИИ)
- [x] i18n: ключи виджетов объединить в `admin/i18n` (`copy-admin-custom.js`)
- [x] ИИ экземпляра только **Выкл | системный ИИ**. Модель и ключ только в Admin → Система → ИИ. Необязательный тайм-аут экземпляра. Никакого тихого `system.ai`. Старые `aiProvider`/`aiModel` экземпляра игнорируются.
- [ ] Не создавать: MCP-сервер, загрузку ресурсов (PLAN: намеренно опущено)

<a id="instanz-ui-jobs"></a>

### 3.5 UI экземпляра по задачам

[PLAN - модель документации](/#/docs/adapterref/iobroker.autodoc/PLAN.md#doku-modell-ui-2026-11-30). Native-поля остаются. Сокращать домашние знания нельзя.

- [x] **1 - Вкладки:** Генерация / Домашние знания / Гости / Оформление / Дополнительно (Notify + ИИ). Списки скрытия и имена скриптов гостей убрать из «Домашних знаний», главу онбординга перенести в «Гости».
- [x] **2 - Гости (opt-in):** флаг (по умолчанию **вкл.**). Вкладка и UI скрытия только при включении. Generate записывает HTML онбординга только в этом случае.
- [x] **3 - Выпадающий список профилей:** фокус на Markdown (а не «какой HTML»). Опция гостей только если HTML для гостей включён.
- [x] **4 - Тексты:** подписи вкладок и вводные тексты - под задачи; README/Wiki кратко. Скриншоты позже.
- [x] **5 - Заметки по функциям:** таблица аналогично заметкам по комнатам и адаптерам в «Домашних знаниях»; скрытия по функциям нет.
- [x] **6 - Type-ahead:** названия комнат, функций и адаптеров через `sendTo getPickNames` (чипы под полем); чипы скрытия для гостей - так же. Скрытия по функции нет.
- [x] **7 - Честные пробелы:** пустые комнаты и заметки без совпадений; `alive`/`connected`; семейство называет движки правил; фраза для гостей - начиная с 5 дельт инвентаря.
- [x] **8 - Баллы настройки:** только ручные проверки настройки; скан без процентов; подсказка о глубине без ИИ.
- [x] **9 - Облегчённый первый запуск:** вкладка «Генерация» со ссылками; форум и фильтр свёрнуты; фразы семейства из скана; `sendTo suggestHouseNotes` (системный ИИ, «Применить»).

<a id="js-controller-8"></a>

### 3.3 js-controller 8 и минимальная версия

Источник: CHANGELOG master. Минимальная версия адаптера ** `>= 7.2.5` ** (stable; 6.x снята). Контроллер **8.0.0** выпущен; минимальная версия адаптера остаётся **7.2.5**.

- [x] **Минимум ≥ 7.2.5** — пользователи `sendTo` и учётные данные system.ai. Не из-за контроллера 8.
- [x] ** `common.supportedMessages.help` ** — флаг + `sendTo help` (`lib/sendToHelp.js`). Ассистенты читают его начиная с **js-controller 8**; 7.2.5 игнорирует флаг, но команда всё равно выполняется.
- [ ] ** `exportPath`:** jsonConfig `diskSelector`, если админка 8 и контроллер 8 предлагают это поле.
- [ ] Исправления на стороне хоста без кода адаптера: `writeFile`/`readDir`-Meta, ACL файлов для не-администраторов (`/files/`).
- [ ] Не забыть про шифрование бэкапов, когда появится KI-B/Backitup.

<a id="iobroker-testing-ci"></a>

### 3.4 CI: `@iobroker/testing` (запомнить)

Подсказка из Telegram 2026-11-29 (сообщество): при **новых релизах** CI падает, если тестовые вспомогательные средства устарели. Уточнение: цель — ** `@iobroker/testing@6.3.4` или новее** и (где используется) ** `@iobroker/legacy-testing@4.0.7` ** — а не «оставаться» на 6.3.3. Более старые линейки адаптеров (5.x) тоже должны обновиться, а не оставаться на testing 5.x.

AutoDoc на `dev`/`main`: ** `@iobroker/testing@^6.3.6` **. Без `legacy-testing`. Начиная с 6.3.4 `setup first` подтягивается, потому что js-controller 8 в интеграционных тестах больше не создаёт `iobroker.json` через install-скрипт.

---

<a id="zurueckgestellt"></a>

## 4. Отложено

### Бэкап / ioBroker.backitup + скрипт KI, вариант B

Краткосрочной разработки не будет. Использовать только после отклика из **latest**/форума. [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#ki-skript-festlegung).

- Архивы обычно ** `*.tar.gz` ** ([ioBroker.backitup](https://github.com/simatec/ioBroker.backitup)), а не только ZIP.
- Доступ: читаемый путь (монтирование) или отдельные `sendTo` в Backitup (`list` / `getSystemInfo` - проверить по актуальной версии). Не дублировать облачные доступы в AutoDoc.
- KI-B: тот же конвейер, что и A, источник = архив.

### Пользовательские шаблоны - DnD

Готово в `ChapterLayout` (перетаскивание/стрелки). Скрытие глав, порядок, пресеты и PDF **готовы**.

---

<a id="optional"></a>

## 5. Опционально (не обязательно)

- Дополнительные диагностические сигналы в `lib/diagnosisSnapshot.js` - только при надёжных данных (как Node сегодня).
- Quick-Start: дополнительные Caps/i18n (`lib/quickStartGuide.js`).
- Wiki `docs/user-guide/`: другие языки (EN/DE + скриншоты уже есть).
- Карточка форума: необязательный шаблон HTML «только система» - достаточно кнопки в экземпляре.
- [x] Онбординг: одна фраза при **крупных** изменениях инвентаря (дельта ≥ 5 изменений).
- js-controller 8: [§ 3.3](#js-controller-8) (`diskSelector`, ACL файлов). Минимум - **7.2.5**.

---

<a id="bewusst-weggelassen"></a>

## 6. Намеренно опущено

- Нефильтрованные общие графы (скрипт/состояние без ограничения)
- Автоматический Mermaid-граф экземпляра хоста (карточек хоста достаточно)
- Полный AST/разбор кода всех скриптов в реальном времени
- REST API / Webhooks, мобильное приложение, Alexa/Google, аналитика, совместная работа
- Собственный **MCP-сервер** (Admin-`/mcp` и `iobroker.mcp` читают файлы + `sendTo`)
- Галерея загрузки ресурсов / собственный HTTP-сервер ресурсов (медиа: URL + небольшие SVG)

---

<a id="erledigt"></a>

## 7. Выполнено (кратко)

Подробная история отмеченных пунктов хранится в **Git** и в **README-Changelog**. Здесь только ключевые этапы:

| Берейх                                                                                                                       | Стоять                       |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Фазы 1-4, профили, i18n EN/DE/FR, мультихост, QR, карточка форума                                                            | ✅                            |
| KI, вариант A; экземпляр только «Выкл» \| System-KI (`system.ai`)                                                            | ✅                            |
| Custom Templates: Hide/Order JSON, пресеты, пользовательские разделы, порядок User/Onboarding                                | ✅                            |
| 5.x.1 гибридный аварийный режим, 5.x.2 Quick Start, Mermaid SVG/mmdc (вручную, **opt-in**; автоматический граф хоста удалён) | ✅                            |
| PDF 0.9.33, States только заглушки с 0.9.39, exportHashes                                                                    | ✅                            |
| Оценка документации только для Setup (скан/подсказки без среднего значения), Admin-MD Diagnose                               | ✅                            |
| Фаза B: UX документации, UX дельт, обзор автоматизации                                                                       | ✅ **0.9.48**                 |
| npm + GitHub Releases + Provenance                                                                                           | ✅ **0.10.0**                 |
| Dependabot 2026-12-23 + Types **8.x**                                                                                        | ✅ `main`/`dev` ** `518d4f5` ** |
| Раунд проверки **#60** (E4052, E6034, CI Node 26)                                                                            | ✅ закрыто                    |
| Платформа 2026-11 (Context-Pack, `sendTo`, React-Tabs, `system.ai`, устройства, заметка к объекту)                           | ✅                            |
| UI экземпляра после заданий, оценка Setup, наборы сканирования, `suggestHouseNotes`                                          | ✅ в **0.10.0**               |