---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodoc/docs/user-guide/README.md
title: AutoDoc - руководство пользователя (первые шаги)
hash: z2M1t6mvcpT8x12OzEEdVtJodlwH8iar0+jQuAghvCU=
---
# AutoDoc - руководство пользователя (первые шаги)

Структурированная справка для **операторов**, которые устанавливают и запускают адаптер из [Репозиторий GitHub](https://github.com/crunchip77/ioBroker.autodoc).

- **Немецкая** вики - Вкладки администратора, скриншоты, вымышленный **„Muster‑Einfamilienhaus“** сценарий для практики: **[`README.de.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md)**

**Рисунки:** Для нескольких вкладок вы получаете **два изображения подряд**: **SVG-схему** (что где расположено, не реальные пиксели), а затем **PNG** реального интерфейса Admin (охвачены все шесть вкладок). Такое сочетание **намеренное**. Если встроенные изображения на GitHub выглядят мелкими, **откройте изображение в новой вкладке** или увеличьте страницу; см. **[`SCREENSHOTS.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md)** (_Читаемость_, **когда переснимать**, конфиденциальность). Именование и конфиденциальность: тот же файл. Подсказки к отдельным полям в Admin (`?`) остаются определяющими. Обзор проекта: **[README](/#/adapters/autodoc)**.

## Предварительные требования

- **Node.js** ≥ 22
- Версии ioBroker, указанные в файле README в разделе **Требования**.

## Установка (URL / клонирование)

Установите через [npm ** `iobroker.autodoc` **](https://www.npmjs.com/package/iobroker.autodoc), по Git URL / клонированием или (после слияния PR в **ioBroker.repositories**) через список адаптеров по умолчанию в ioBroker Admin. См. раздел **Install** в основном README. Списки по умолчанию поддерживаются в **[ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories)**. После добавления экземпляра откройте **Instances → AutoDoc.X → Config**.

## Вкладки администратора (что настраивать в первую очередь)

1. **Generate** - название проекта, язык документации, фокус Markdown (не «какой HTML»), переключатель гостевого HTML, таймеры, лимиты сканирования, базовый URL для QR-кода, необязательный PDF.
2. **Знания о доме** - playbook дома (`guestHelpNote`, заметки, строки устранения неполадок, необязательный Mermaid). Списки скрытия здесь **не** находятся.
3. **Guests** - только если включён гостевой HTML: скрытие комнат и адаптеров, главы для гостей.
4. **Appearance** - тема, главы для Admin и семьи, пользовательский Markdown; PDF остаётся на вкладке **Generate**.
5. **Extra** - необязательные уведомления и System AI.

PNG ниже могут всё ещё показывать прежние названия вкладок до переснятия ([`SCREENSHOTS.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md)).

### Рисунки

**SVG-схемы** и **PNG-скриншоты** намеренно **парные**: SVG - **схематичное** изображение той же вкладки, а PNG - **реальный** вид Admin (демо-экземпляр; раскладка зависит от темы и версии). Встроенный просмотр GitHub часто уменьшает изображения, поэтому **откройте файл полностью** или используйте масштабирование браузера, чтобы читать мелкие подписи.

![Основные настройки - схема](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-tab-grundeinstellungen.svg)

_Реальный административный интерфейс:_

![Вкладка «Основные настройки» - скриншот](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-grundeinstellungen-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

![Моя документация - схема](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-tab-meine-dokumentation.svg)

_Реальный административный интерфейс (демо-версия; **Моя документация** представляет собой длинный список из четырех скриншотов, сверху вниз):_

**1/4 -** Проект, контакты и заметки; тексты для помощи гостям и повседневной автоматизации.

![Моя документация - скриншот (1/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**2/4 -** Playbook, необязательная диаграмма **Mermaid** (флажок), экстренные однострочные команды (WLAN / питание / вода).

![Моя документация - скриншот (2/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-2.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**3/4 -** Краткая строка «разное» (необязательно); примечания для каждого адаптера и каждой комнаты.

![Моя документация - скриншот (3/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-3.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**4/4 -** Скрытие комнат или адаптеров для каждого профиля (при регистрации или для пользователя/семьи); видимость имен файлов JavaScript для гостей.

![Моя документация - скриншот (4/4)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-meine-dokumentation-admin-4.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

![Расширенные настройки - схема базового URL (фиктивный хост)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/fig-erweitert-basisurl.svg)

_Реальный административный интерфейс (демоверсия; **Расширенные настройки** - это длинная прокрутка - два скриншота, сверху вниз). **Базовый URL** и пути экспорта - это **заглушки**, а не ваша реальная сеть._

**1/2 -** Ограничения на контент; **экспорт в файлы** (короткие заполнители в состояниях `documentation.*`); необязательный **базовый URL** для целей закладок/QR-кодов.

![Вкладка «Дополнительно» - скриншот (1/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-erweitert-basisurl-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**2/2 -** Документация: параметры **настройки оценки**; необязательный путь **экспорта в файловую систему**; **PDF после каждого запуска** (Puppeteer / Chromium).

![Вкладка «Дополнительно» - скриншот (2/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-erweitert-basisurl-admin-2.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

_Реальный административный интерфейс (демоверсия; вкладка **HTML-экспорт и дополнительные главы** - три скриншота, сверху вниз). В вводном тексте упоминается **PDF** (переключатели находятся в разделе **Дополнительно**). Замените URL-адреса логотипов / текст демонстрации пользовательских глав своими собственными заполнителями для публичных репозиториев._

**1/3 -** Внешний вид: HTML **цветовая схема** и **предустановленные** параметры, опциональный **логотип боковой панели** URL.

![Экспорт в HTML и дополнительные главы - скриншот (1/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**2/3 -** Профиль **администратора**: порядок глав и скрытые главы (массивы **JSON**). **Пользователь/Семья**: скрытые главы и порядок (**JSON**).

![Экспорт в HTML и дополнительные главы - скриншот (2/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin-2.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**3/3 -** **Ввод в курс дела**: скрытые главы и порядок (**JSON**); **пользовательские главы в формате Markdown** (**JSON** объекты); нижний колонтитул содержит ссылки на необязательные шрифты/CSS (поля ниже).

![Экспорт в HTML и дополнительные главы - скриншот (3/3)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-html-export-pdf-hint-admin-3.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

_Реальный административный интерфейс (демоверсия; **Уведомления** - пропустите эту вкладку, если вам не нужны сообщения после выполнения). Не размещайте **идентификаторы экземпляров адаптеров**, получателей и пользовательские шаблоны **в публичных репозиториях** или используйте заполнители._

![Вкладка «Уведомления» - скриншот](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-benachrichtigungen-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

_Реальный административный интерфейс (демоверсия; **документация по ИИ** - длинная вкладка, два скриншота **сверху вниз**). Встроенные уведомления о **конфиденциальности/оборудовании** - это текст продукта. Для публичных репозиториев предпочтительнее использовать **локальные поля Ollama** или **засекреченные** поля облака; никогда не публикуйте **ключи API**._

**1/2 -** Выбор поставщика и модели, **базовый URL Ollama**, таймаут запроса.

![Документация по ИИ - скриншот (1/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-ki-dokumentation-admin.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

**2/2 -** Необязательные **подсказки контекста** для оператора (только для промпта); **temperature**; добровольная опция **«AI объясняет JavaScript-скрипты»**.

![Документация по ИИ - скриншот (2/2)](../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/screen-ki-dokumentation-admin-2.png)

_Источник: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (май **2026**)._

Именование, подсказки по **PNG**, редактирование: **[`assets/SCREENSHOTS.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md)**.

## Примеры использования Cookbook (Mermaid и JSON)

Пошаговый JSON для **пользовательских разделов** также приведён в **[`README.de.md`](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md)** (раздел о сценарии). Для **дополнительных диаграмм для копирования**, шаблонов **порядка глав и списка скрытия**, а также вариантов ** `customDocSectionsJson` ** см. основной **[README](/#/adapters/autodoc)**. Для **немецкоязычного** изложения (**списки скрытия перед переупорядочиванием**, мини-рецепты): **[`README.de.md` - Шаг 6 - порядок глав / скрытие](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook)**.

- [**Примеры рецептов русалок**](/#/adapters/autodoc#mermaid-cookbook-examples)
- [**Фрагменты JSON-редактортов**](/#/adapters/autodoc#json-cookbook-snippets)

Используйте эти ссылки при переходе из подсказок полей Admin: ** `blob/main/README.md#…` ** открывает **Preview** (читаемый вид). Якоря заголовков соответствуют английским названиям `###` в основном README; поведение прокрутки - **по возможности**. URL-адреса `#…` в корне репозитория остаются ненадёжными, поэтому всегда используйте ** `blob/main/…#…` **.

## Создание документации

Запустите команду **Генерация** из экземпляра (состояние `action.generate` или включенное вами расписание). После успешного выполнения вы получите:

- **Файлы** в папке `/files/autodoc.<instance>/` - канонический **HTML** (admin, user, onboarding), **Markdown**, **JSON**
- **Состояния**, такие как `info.htmlUrlAdmin` / `info.htmlUrlUser` / `info.htmlUrlOnboarding`, `info.lastGeneration`, …

Большой Markdown, HTML для Admin и модель JSON хранятся **только** в ** `/files/` ** (`autodoc-latest.*`, HTML профиля). Состояния ** `documentation.markdown` **, ** `documentation.html` ** и ** `documentation.json` ** содержат **короткие заглушки**. Для полного текста используйте ** `info.htmlUrl*` **, ** `/files/` ** или действия загрузки.

**Хэши:** адаптер обновляет ** `documentation.exportHashes` ** - **SHA-256 (hex)** от последнего **Markdown**, **HTML для Admin**, **JSON** и (после успешного запуска **PDF**) файлов ** `autodoc-*.pdf` **. Так интеграции могут дёшево определить, изменился ли документ, не разбирая полные данные.

## QR-код для регистрации и скопированная ссылка

Гостям необходим **доступный** URL-адрес браузера для просмотра HTML-файла регистрации. Настройте **базовый URL-адрес ioBroker** (расширенные настройки) в соответствии с тем, как _вы_ открываете административную панель (схема, хост, порт). Неправильные или пустые значения приводят к сбою QR-кода/копирования на других устройствах - см. README **публичный базовый URL-адрес**.

## Дополнительный интерфейс командной строки Mermaid

Необязательный пакет ** `@mermaid-js/mermaid-cli` ** (устанавливается командой `npm install` на хосте адаптера) при успешной работе отрисовывает диаграммы во **встроенный SVG во время генерации HTML**. Это лучше для офлайн-копий и даёт **отсутствие скрипта jsDelivr** в экспорте, если все диаграммы встроены. Если некоторые блоки остаются как `<pre class="mermaid">` (CLI отсутствует или диаграмма не отрисовалась), HTML всё равно загружает Mermaid из CDN в браузере. Особенности Puppeteer и ОС (PDF и mmdc используют схожие предположения о Chromium) см. в PLAN/TODO, **Фаза 5**.

## Проверка репозитория перед релизом

Сопровождающие запускают **адаптер-чекер** из клонированного репозитория (он ожидает ветку по умолчанию, которую вы передаёте в `repochecker`; `package.json` использует ** `main` **):

```bash
npm install
npm run adapter-check
```

Интерпретацию см. в ** `CONTRIBUTING.md` ** (** `common.extIcon` **, npm-пакет ** `iobroker.autodoc` **, **W4001** до слияния PR в repositories, известные особенности repochecker). CI по-прежнему запускает ** `npm test` **, ** `npm run lint` **, ** `npm run check` **.

## Здесь только демонстрационный контент

В примерах в документации используется **нейтральная формулировка для демонстрации**. **Не** используйте реальные IP-адреса, имена хостов локальной сети из рабочей среды или данные с форумов/карточек.