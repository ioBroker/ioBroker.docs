---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodoc/docs/user-guide/README.de.md
title: AutoDoc - Конфигурация мгновенного действия (Wiki)
hash: 7OlQbXY4OCl+13gN7njPGlmezNs4fCKYc8Od5m9Rd34=
---
# AutoDoc - Конфигурация мгновенного действия (Вики)

На этом веб-сайте отображаются **Betreuer** и **Haus-Admins**, **AutoDoc-Instanz** im ioBroker-Admin einrichten: Sie beschreibt die **Registerkarten**, был типичным пользователем и **Screenshots** zur Orientierung.

**Inline-Hilfe** в поле под администратором (`jsonConfig`) должен быть **fachliche Referenz** - эти данные ergänzt sie um **Überblick, Bilder und ein Übungsszenario**. **Документация Klickbare:** В Instanz-Tabs zeigt AutoDoc для использования **собственных GitHub-Links** (нет или Fließtext в der `?`-Tooltip-Hilfe - не все URL-адреса больше не используются).

**В зависимости от ссылки** в браузере **не всегда открывается один и тот же файл на GitHub:** **Ориентация** (вкладки, язык, базовый URL, PDF, **порядок глав/скрытие**, JSON дополнительных глав) → **Wiki DE** (`README.de.md`); **длинные кулинарные книги для копирования** (Mermaid, поля JSON, CSS) → **английский главный [README](/#/adapters/autodoc)**. Ниже, в **учебном сценарии**, есть дополнительно **те же темы** со **скриншотами** - там по-прежнему используются якоря вики ** `#wiki-step…` ** / ** `#wiki-admin…` **.

Я являюсь администратором с **Instanz-Konfiguration** и **Zusätzliche Markdown-Kapitel** zwei **getrennte** Links - erster Sprung **[Registerkarten](#wiki-overview-registerkarten)**, zweiter **[Schritt 4 - Пользовательские разделы](#wiki-step4-custom-sections-json)**. Чтобы получить текстовую отметку на дизельном топливе в адаптере, необходимо указать «Мгновенную настройку» в течение 4 секунд.

## Schnellzugriff - с административными ссылками (например, ссылка: Wiki DE или README EN)

Семь **задокументированных основных тем** в **быстром доступе** внизу (**четыре** немецкоязычных якоря вики ** `README.de.md` **, ** `id=` ** установлены · **три** английских переходов к кулинарной книге в главном `README.md`) ведут на ** `blob/main/…` ** (ежедневная работа мейнтейнеров часто в ветке ** `dev` **). **Примечание:** в экземпляре **кроме того** есть другие кликабельные строки ** `staticLink` ** (например, вкладка **HTML-экспорт**, подраздел **Видимые главы (по профилю)**: там **README - JSON-кулинарная книга**, а сразу под ней **Wiki DE - шаг 6**).

**Wiki DE** (`blob/main/docs/user-guide/README.de.md`, Markdown-**предпросмотр**, моноширинный ** `id=` **):

- [Язык документации и изменения](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-doc-lang)
- [Открытый Basis-URL/QR](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-step3-qr-base-url)
- [Экспорт PDF (Puppeteer)](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-pdf-export)
- [Шритт 6 - Kapitelreihenfolge или ausblenden](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook)

**English Haupt-README - Kochbuch** (`blob/main/README.md`, Überschriften-Slugs, Sprung **лучшая попытка**):

- [Mermaid-Kochbuch](/#/adapters/autodoc#mermaid-cookbook-examples)
- [JSON-Kochbuch](/#/adapters/autodoc#json-cookbook-snippets)
- [HTML - Шрифт и CSS](/#/adapters/autodoc#html-custom-css-examples)

**Технические основы** (системные требования, описание проекта) также находятся в английском главном [README](/#/adapters/autodoc). **Сценарий и скриншоты** для Mermaid/JSON/HTML/CSS: ниже в этом файле (**шаги 4-7**) и по адресу ** `#wiki-step5-mermaid` ** и т. д. - **ссылки администратора на кулинарную книгу** намеренно ведут на **английские** разделы с фрагментами.

**Ссылки экземпляра (`staticLink`):** **цели** соответствуют списку быстрого доступа (`blob/main/…`); одинаковые ссылки могут появляться **в нескольких** местах вкладки (поэтому кликабельных строк **больше**, чем **семи** переходов по темам в заголовке). URL корня репозитория с `#…` остается ненадежным - всегда используйте ** `blob/main/…` **. После крупных переработок проверяйте **slug** и ** `admin/jsonConfig.json` **.

**Частая ошибка:** ** `raw.githubusercontent.com/…/README.md` ** - это только **обычный текст**, там **переходы `#…` практически не работают**. Всегда открывайте **предпросмотр на GitHub** (`github.com/…/blob/<branch>/…#.…`), как это делают административные ссылки.

**Якорные метки:** цели вроде ** `#wiki-admin-pdf-export` ** и ** `#wiki-step3-qr-base-url` ** расположены на ** `h2`/`h3` с фиксированным `id=` ** - предпросмотр GitHub надежнее прокручивает к ним, чем к простому ** `<a id="…"></a>` ** без заголовка (что часто выглядит как "всегда начало страницы").

**"Открыть в новой вкладке":** ссылка и ** `#…` ** корректны, однако предпросмотр Markdown на GitHub иногда остается **вверху**, так как страница рендерится **асинхронно**, и браузер выполняет переход **до** появления цели в DOM ([известное поведение](https://github.com/github/markup/issues/1807), а не только "ваш браузер"). **Обычно помогает:** после загрузки нажать **Enter** в адресной строке (повторно применить хеш), один раз **F5** или открыть ссылку **в той же вкладке**.

**Справка по ID якорей (устойчиво к обслуживанию):** **главный README:** `#mermaid-cookbook-examples`, `#json-cookbook-snippets`, `#html-custom-css-examples` - фиксированные ** `###`-имена slug**, а не хрупкие номера строк. ** `README.de.md`:** в том числе `#wiki-admin-doc-lang`, `#wiki-overview-registerkarten`, `#wiki-step3-qr-base-url`, `#wiki-admin-pdf-export`, `#wiki-admin-json-cookbook`, `#wiki-admin-html-css`, `#wiki-step4-custom-sections-json` (альтернативные закладки с длинным ** `#schritt-4--…`-slug** часто надежнее), `#wiki-step5-mermaid`. **После переработок** согласуйте ID и ** `admin/jsonConfig.json` ** (указание по поддержке также дано в виде HTML-комментария перед лицензией в главном [README](/#/adapters/autodoc)). В корне репозитория `#…` только ** `### Optional PDF export …` ** случайно получил тот же slug, что и `#optional-pdf-export-puppeteer`; остальные короткие хеши там не подошли - либо в просмотрщике **Blob** все равно не переходят надежно.

**Отключенный момент:** **Мгновенный** → Ihre AutoDoc-Instanz → **Schraubenschlüssel** (Конфигурация).

**Zu den Bildern:** Wo ein **SVG** steht, beschreibt es die **Tab-Struktur** Schetisch; der **Скриншот** darunter zeigt Dieselbe Stelle в der **echten Oberfläche** (Демо). В GitHub вы можете просмотреть Vorschauen часто - Bild в новой вкладке или увеличить ее. Обратите внимание на **Aufnahmen, Verpixelung und Datenschutz** sowie **wann neue Screenshots notig sind**: **[`SCREENSHOTS.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md)**.

---

<h2 id="wiki-admin-doc-lang">Kurz vom Haupt-README (Betrieb)</h2>

- **Язык документации** (вкладка **Создать**): управляет заголовками и фиксированными текстами во **всех HTML-профилях** и в Markdown; также **короткими строками** для сравнения инвентаря ("changes since last run") и для карточек **Changelog** при повторной генерации - более старые сохраненные строки changelog отображаются на **текущем** языке экспорта. Подробнее: тот же переход на GitHub, что и в **"Быстрый доступ"** → _Язык документации и изменения_.
- **Создать → Скрыть "Изменения с последнего запуска"** (`hideAdminDeltaSinceLastRun`): скрывает только **желтый блок изменений** в HTML-обзоре системы **Admin** и соответствующий блок в Markdown **Admin**; **главы Changelog**, HTML для семьи и гостей остаются без изменений.
- **Пользователь/Семья**: bei **echten** Inventaränderungen seit dem letzten Schnappschuss (nicht beim ersten Lauf) erscheint ein kurzer **Alltagssatz** unter dem Titelblock - **Onboarding** nicht.
- **Основной URL-адрес / QR / «Ссылка для копирования»**: Dieselbe Einstellung wie der Browser-Zugang zum Admin, **ohne** Slash am Ende; nach Änderung **Документация**. Ausführlich: **«Schnellzugriff»** → _Öffentliche Basis-URL/QR_.

<h3 id="wiki-admin-pdf-export">PDF-Export (Puppeteer)</h3>

- **PDF**: при необходимости ** `puppeteer` ** в **каталоге адаптера**; переключатель под **Создать** или точка данных ** `action.exportPdf` **. См. **"Быстрый доступ"** → _Экспорт PDF (Puppeteer)_.
- **Dateisystem-Export / Docker**: Host-Ordner einbinden und im Adaptor den **Container-Pfad** eintragen - Kurzhinweis auch in der Feldhilfe.
- **Большие изображения / Redis:** Большие изображения или двоичные файлы **не** храните как **значения состояний** в **объектной базе данных** - при бэкенде **Redis** большие блоки сильно увеличивают потребление ОЗУ. Лучше использовать **внешние URL** или небольшие **SVG**. AutoDoc в любом случае хранит полный текст только под ** `/files/` **; ** `documentation.markdown` / `.html` / `.json` ** - это **короткие заглушки** (не замена хранилищу медиа) - см. [PLAN.md - Медиа (MVP)](/#/docs/adapterref/iobroker.autodoc/PLAN.md#architektur-medien-mvp).

---

<h2 id="wiki-overview-registerkarten">Registerkarten — was gehört wohin?</h2>

1. **Создание** - **название проекта** и **язык документации**; **фокус Markdown** (а не «какой HTML»); **HTML для гостей** вкл./выкл. (по умолчанию включено); **когда** документация генерируется заново; границы сканирования; **базовый URL** / QR; опционально **PDF**.
2. **Домашние знания** - плейбук помимо ioBroker (заметки, процессы, Mermaid, короткие строки для экстренных случаев). Списки скрытых элементов сюда **не** относятся.
3. **Гости** - только если HTML для гостей включен: что гости (и, при желании, семья) не должны видеть; главы для гостей. Админский HTML остаётся полным архивом.
4. **Оформление** - тема, главы для администратора/семьи, собственные блоки Markdown, шрифт/CSS. Главы для гостей - во вкладке Гости. PDF - в разделе **Создание**.
5. **Дополнительно** - необязательное уведомление и **Выкл | Системный ИИ**. Ни то, ни другое для документации не обязательно.

Скриншоты ниже могут ещё показывать **старые** названия вкладок, пока их не сделают заново ([`SCREENSHOTS.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md)).

После изменений содержимого: запустите **Создать документацию** (кнопка или точка данных ** `action.generate` **) или дождитесь заданного таймера.

---

## Скриншоты вкладок

**SVG + PNG используется:** Схема отображается в реальном пользовательском интерфейсе (демонстрационный экземпляр; макет может быть изменен в версии администратора).

![Grundeinstellungen - схема überblicksartiges](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-tab-grundeinstellungen.svg)

_Echte Admin-Oberfläche (Demo-Instanz; je nach Theme/Version abweichend):_

![Grundeinstellungen - Скриншот](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-grundeinstellungen-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

![Основная документация - Freitext- und Diagrammbereiche (схема)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-tab-meine-dokumentation.svg)

_Echte Admin-Oberfläche - **Моя документация** - это длинный свиток; vier Скриншоты **von oben nach unten** (Демо):_

**1/4 -** Projekt, Kontakt & Hinweise; Hilfe & Abläufe (Клартекст).

![Моя документация - Скриншот (1/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**2/4 -** Сборник правил, опционально **Mermaid**-Диаграмма, автоматическая топология хоста, Notfall-Kurzzeilen (WLAN/Strom/Wasser).

![Моя документация - Скриншот (2/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-2.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**3/4 -** Kurzzeile Sonstiges (опционально); Адаптер и уведомление.

![Моя документация - Скриншот (3/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-3.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**4/4 -** Выбор/адаптер для профиля (адаптация или пользователь/семья); Внутренний JavaScript-Dateinamen для гостей.

![Моя документация - Скриншот (4/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-4.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

![Erweitert - Basis-URL и Hinweise (Schema, Beispieldomain)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-erweitert-basisurl.svg)

_Echte Admin-Oberfläche - вкладка **Erweitert**, длинный прокрутка; zwei Скриншоты **von oben nach unten** (Демо; **Basis-URL** и Exportpfade nur **Beispiele**):_

**1/2 -** Инхальт и Гренцен; **Экспорт в Дайтеен** (Платцхалтер в `documentation.*`); необязательный **Базовый URL**.

![Эрвейтерт - Скриншот (1/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-erweitert-basisurl-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**2/2 -** **Doku-Setup-Score**; опционально **Dateisystem-Export**; **PDF nach jedem Lauf** (Кукловод/Chromium).

![Эрвайтерт - Скриншот (2/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-erweitert-basisurl-admin-2.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

_Echte Admin-Oberfläche - Вкладка **HTML-Export & Zusatzkapitel**, скриншоты **von oben nach unten** (Демо). Im Einleitungstext Hinweis auf **PDF** (Schalter unter **Erweitert**). Для дополнительных репозиториев: URL-адреса логотипов и текстовые сообщения в **eigenen** Zusatzkapiteln durch **generische Beispiele** ersetzen._

**1/3 -** Информация: **Фарбсхема** и **Предустановка** (HTML), опционально **URL-адрес логотипа** (Seitenleiste).

![HTML-экспорт и Zusatzkapitel - Скриншот (1/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**2/3 -** **Администратор**: Глава и поддержка главы (**JSON**). **Пользователь/Семья**: ausgeblendete Kapitel & Reihenfolge (**JSON**).

![HTML-экспорт и Zusatzkapitel - Скриншот (2/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin-2.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**3/3 -** **Внедрение**: ausgeblendete Kapitel & Reihenfolge (**JSON**); **eigene Markdown-Kapitel** (**JSON**-Objecte); несколько дополнительных советов по использованию CSS.

![HTML-экспорт и Zusatzkapitel - Скриншот (3/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin-3.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

_Echte Admin-Oberfläche - Tab **Benachrichtigungen** (необязательно; bei Bedarf **überspringen**). **Instanznamen**, Empfänger und Vorlagen in **öffentlichen Repos** nur mit **Platzhaltern** ausfüllen orer weglassen._

![Бенахрихтигунген - Скриншот](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-benachrichtigungen-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

_Echte Admin-Oberfläche - Вкладка **KI-Документация**, длинный прокрутка; **Zwei Скриншоты от oben nach unten** (Демо). **Datenschutz-** и **Hardware-Hinweise** в пользовательском интерфейсе с лучшими адаптерами - Cloud‑Anbieter nur nutzen, wenn das für euch passt._

**1/2 -** Доступ **Выкл | Системный ИИ** (Админ → Система → ИИ); необязательный тайм-аут.

![КИ-Документация - Скриншот (1/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-ki-dokumentation-admin.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

**2/2 -** **Контекстные подсказки для ИИ** (только для запроса); добровольное включение **«ИИ объясняет JavaScript-скрипты»**.

![КИ-Документация - Скриншот (2/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-ki-dokumentation-admin-2.png)

_Дополнительно: AutoDoc **0.9.43**, администратор ioBroker **≥ 7.6.20** (стенд **2026-05**)._

---

## Wo Liagen Die Fertigen Exporte?

- Все профили (HTML для администратора/пользователя/онбординга, Markdown, JSON) - в ** `/files/autodoc.<instanz>/` **, в том числе `autodoc-latest.*`, а при необходимости и **более старые** файлы с временными метками.
- Точки данных, например ** `info.htmlUrlAdmin` ** / ** `User` ** / ** `Onboarding` **, ** `info.lastGeneration` **.
- ** `documentation.exportHashes` ** - SHA-256 в hex для экспорта «latest» (Markdown, HTML администратора, JSON); после запуска **PDF** дополнительно - ** `autodoc-*.pdf` **.

**Структура хранения:** полный текст находится **только** под ** `/files` **; ** `documentation.*` **-состояния - **короткие заглушки** (состояние адаптера **0.9.43**). Если вы подключаете автоматизацию: читайте полный текст из ** `/files` **, ** `info.htmlUrl*` ** или из действий загрузки.

---

## Übungsszenario: «Muster-Einfamilienhaus»

> **Nur Übung:** Alle Werte sind **frei erfunden**. Вы можете указать **Адрес**, **WLAN-шлюз**, **внутренние IP-адреса**, **Форум-карту** или сообщения о продуктах в «Снимках экрана» или Git übernehmen - «liber **Platzhalter**» и собственные **локальные** сообщения.

**Ausganglage:** Zweistöckiges Einfamilienhaus mit ioBroker (**Heizszenen**, Licht ua in **Wohnzimmer**, **Treppenhaus**, Kinderzimmer), ergänzend z. B. Использование KNX - это **nachvollziehbare Beispieltexte**, nicht um echte Hausdaten.

<h3 id="wiki-step1-basis">Schritt 1 — Basis</h3>

- Projektbezeichnung: z. Б. **"Musterhaus Schulweg"** (keine echte Anschrift).
- Язык документации: **DE**.
- Nach Änderungen Minestens einmal **Документация**.

### Шаг 2 - Гости и семья (вкладка **Домашние знания**; скрытие - в разделе **Гости**)

- ** `guestHelpNote` **: ключевые слова (**экстренный контакт**, **предохранители**, **гостевой Wi-Fi отдельно от основной сети** - только то, что вы действительно хотите так документировать).
- Опционально **Kurzzeilen** WLAN/Strom/Wasser.
- ** `ownerPlaybookNote` **: несколько пунктов из повседневной жизни (например, **горячая вода** только после …).
- Felder dürfen **leer** bleiben - ohne eure Texte füllt sich nichts von alleine.

<h3 id="wiki-step3-qr-base-url">Schritt 3 — QR &amp; Link (Tab Erzeugen)</h3>

**Basis-URL** = исходный адрес, с **ihr** администратором в браузере (**https\://…** или **<http://host:8081>**), **ohne** Schrägstrich am Ende. Danach Wieder **Документация**. Проверьте работу **Heim-WLAN**, ничего не будет показано. Ausführlicher: **«Schnellzugriff»** доступен → _Öffentliche Basis-URL/QR_.

<h3 id="schritt-4--zusätzliches-markdown-kapitel-tab-html---zusatzkapitel--custom-sections-customdocsectionsjson"><span id="wiki-step4-custom-sections-json"></span>Schritt 4 — Zusätzliches Markdown-Kapitel (Custom sections, JSON)</h3>

В поле: нужные **JSON-Array** с объектами `title`, `body`, необязательные `profiles` - Platzhalter и Hilfetext в Admin Beachten.

**Weitere Beispiele** (Reihenfolgen, Ausblenden, zweites Mermaid-Muster): **"Schnellzugriff"** → _JSON-Kochbuch_ und _Mermaid-Kochbuch_ (англ. README); Schritt‑für‑Schritt Ausblenden/**Reihenfolge-Einstieg**: **«Schnellzugriff»** → [Schritt 6 - Wiki DE](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook).

```json
[
  {
    "title": "Musterhilfe Gast-WLAN",
    "body": "Beispieldaten: Hier steht später _Ihr_echter Hinweistext (Markdown)._",
    "profiles": ["onboarding", "user"]
  }
]
```

Максимальное количество **12** очков; sehr lange Texte werden beim Erzeugen gekürzt.

<h3 id="wiki-step5-mermaid">Schritt 5 — Optional Mermaid (Tab Hauswissen)</h3>

Сначала включите флажок **Включить диаграмму Mermaid в документацию**, затем замените заглушки. **Готовые диаграммы для копирования:** **«Быстрый доступ»** → _Кулинарная книга Mermaid_.

При установке **Mermaid-CLI** можно использовать диаграммы в формате **SVG** в формате HTML (offlinefreundlich). Любой CLI или любой другой элемент `<pre class="mermaid">` и браузер могут быть загружены **jsDelivr** - здесь есть административная информация.

**Скрытие:** идентификатор главы ** `mermaid` ** в соответствующих списках **Скрытие**.

<h3 id="wiki-admin-json-cookbook">Schritt 6 — Kapitelreihenfolge oder ausblenden</h3>

Вкладка **HTML-Экспорт и Zusatzkapitel**: je Profil (Администратор/Пользователь/Семья/Онбординг) gibt es zwei Arten Felder:

- ** `…HiddenChaptersJson` ** - полностью **скрыть** главу (она тогда также отсутствует в том же профиле в разделе **Markdown**).
- ** `…ChapterOrderJson` ** - **порядок** только для глав, которые не скрыты.

Die **Felderhilfe (`?`)** bleibt die **Kanontabelle** der erlaubten English Kapitel-**Ids** für dieses Profil; diese Wikiseite ergänzt **Rezepte**.

### Эрстер Грифф: weniger Pflege durch Ausblenden

Если вы хотите, чтобы документация была **«короче»**, сначала попробуйте **скрыть** лишнее, а не поддерживать новую сортировку («сначала уберите, потом пересортируйте»). **Допустимые Id:** как в ** `?`‑подсказках** у соответствующего JSON-поля (**Admin**/User/Onboarding различаются). Mermaid, **написанный вами**, находится в главе Admin ** `manual` **; в профиле **User** ** `mermaid` ** - это отдельный Id.

Копировать-Вставить-Beispiele (z.B. nur Changelog weg или User-Skript-Kapitel aus): **"Schnellzugriff"** → [JSON‑Kochbuch (англ. README)](/#/adapters/autodoc#json-cookbook-snippets).

### Reihenfolge - wie die Logik gedacht ist

- ** `[]` ** или пустое поле ⇒ **стандартный порядок** адаптера (**ссылка на исходный код** `USER_HTML_CHAPTER_KEYS` / `DEFAULT_ADMIN_CHAPTER_ORDER` / `ONBOARDING_HTML_CHAPTER_KEYS` в `lib/docTemplateConfig.js` - изменения в продукте следует отражать там и в JSON-кулинарной книге).
- Их текст может быть изменен как **JSON‑Array** в Reihenfolge ein. **Все идентификаторы, которые вы используете**, поместите AutoDoc в отдельные продукты **подсказки** - они должны быть включены в ваш список (außer ihr wollt eine **strikt geschlossene** Reihenfolge).
- ** `Unbekannte` ** или неправильно написанные идентификаторы (учитывается **регистр**; например `atAGlance`) **молча пропускаются** - если «ничего не меняется», сначала проверьте опечатки.

### Мини‑Резепт: zwei User‑Kapitel nach vorn holen

Достаточно указать два идентификатора, чтобы поставить их **перед** остальными; адаптер добавляет недостающие главы в конец во встроенном стандартном порядке. Пример: ** `guestHelp` ** и ** `manual` ** в самом начале для профиля пользователя:

```json
["guestHelp", "manual"]
```

Vollständige **volle Reihenfolge** (bei Bedarf kopieren für User‑Profil, Stand Code wie oben beschrieben):

```json
["manual", "ai", "guestHelp", "atAGlance", "rooms", "scripts", "routines", "ownerPlaybook", "mermaid", "adapters", "custom", "system", "troubleshooting"]
```

### Wo noch mehr Schnipsel stehen

- **«Быстрый доступ»** → **[JSON-кулинарная книга](/#/adapters/autodoc#json-cookbook-snippets)** (переупорядочить администратора, дополнительные списки скрытых элементов, ** `customDocSectionsJson` ** …).
- Gleicher Abschnitt im **Übungsszenario**, чтобы увидеть **Скриншоты** verknüpfbar.

Nach Änderungen: **Documentation erzeugen** и einen Export-Link (`info.*Url*`) kurz prüfen.

<h3 id="wiki-admin-html-css">Schritt 7 — Optional: Schrift &amp; zusätzliches CSS</h3>

Nur für den **HTML**-Export (вкладка **HTML-Export & Zusatzkapitel**, Bereich **Необязательно: Эйджин Шрифт и CSS**). Die **Tooltips** (`?`) включает **Copy-Paste-Starter**; Hintergrund und Selektoren (`nav`, `nav ul li a`, …): **«Schnellzugriff»** → _HTML - Schrift & CSS_. Nach Änderung wieder **Документация**.