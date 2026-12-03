---
chapters: {"pages":{"de/adapterref/iobroker.statechart/README.md":{"title":{"de":"ioBroker.statechart"},"content":"de/adapterref/iobroker.statechart/README.md"},"de/adapterref/iobroker.statechart/reference.md":{"title":{"de":"ioBroker.statechart: Referenz"},"content":"de/adapterref/iobroker.statechart/reference.md"},"de/adapterref/iobroker.statechart/development.md":{"title":{"de":"ioBroker.statechart: Entwicklung"},"content":"de/adapterref/iobroker.statechart/development.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.statechart/development.md
title: ioBroker.statechart: Разработка
hash: eakrekmbYm4e1s84pd4V2LizmuTPTN3KaOgh9NjObyw=
---
# ioBroker.statechart: Разработка

[Обзор](/#/adapters/statechart) | [English](https://github.com/IggePop/ioBroker.statechart/blob/main/docs/en/development.md)

```bash
npm install
npm run build                # Adapter (src/ nach build/) und Admin-Tab bauen
npm run dev-server setup     # einmalig: lokale ioBroker-Testinstanz in .dev-server/
npm run dev-server watch     # starten, Admin unter http://127.0.0.1:8081/, baut den Adapter bei Änderungen neu
npm run upload:tab           # in einem zweiten Terminal: den Tab in die Testinstanz hochladen
```

Адаптер и редактор написаны на TypeScript. Редактор импортирует модель диаграммы, проверку и генератор кода напрямую из `src/lib/`, поэтому оба используют один и тот же код.

| Скрипт                        | Описание                                                                                                                                                                                                                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev-server`                  | Запускает [`dev-server`](https://github.com/ioBroker/dev-server) с указанной командой. Перед этим он применяет патчи из `patches/`: dev-сервер ищет процесс адаптера с помощью `wmic.exe`, которого в Windows 11 25H2 больше нет, а WebSocket-соединение, сброшенное браузером (`ECONNRESET`), привело бы к его аварийному завершению |
| `build` / `watch`             | Собрать адаптер (`src` в `build`) и вкладку (`admin/src` в `admin/build`), с проверкой типов                                                                                                                                                                                                                                          |
| `build:ts` / `watch:ts`       | Собрать только адаптер                                                                                                                                                                                                                                                                                                                |
| `build:react` / `watch:react` | Собрать только вкладку                                                                                                                                                                                                                                                                                                                |
| `upload:tab`                  | Собрать вкладку и записать файлы админки в запущенный экземпляр dev-сервера (работает, пока запущен `dev-server watch`)                                                                                                                                                                                                               |
| `test`                        | Модульные тесты (`src/**/*.test.ts` и `admin/src/**/*.test.ts`) и тесты пакета                                                                                                                                                                                                                                                        |
| `check`                       | Проверка типов адаптера и вкладки                                                                                                                                                                                                                                                                                                     |
| `lint`                        | ESLint                                                                                                                                                                                                                                                                                                                                |
| `translate`                   | Перевести тексты адаптера                                                                                                                                                                                                                                                                                                             |
| `release`                     | Создать новый релиз                                                                                                                                                                                                                                                                                                                   |

После изменений в `io-package.json` выполните `npm run dev-server upload` и перезапустите `npm run dev-server watch`.

Пока запущен `dev-server watch`, он сам пересобирает адаптер в `src` при каждом изменении. Поэтому не запускайте `npm run build`
или `npm run build:ts`: они сначала удаляют `build`, а затем dev-сервер, возможно, уже не скопирует файлы в
`build/lib` в свой экземпляр. Если это произошло, перезапустите `dev-server watch`.

**Собранные адаптер (`build`) и вкладка (`admin/build`) коммитятся**, потому что установки из GitHub не выполняют сборку.
После изменений в `src` или `admin/src` выполните `npm run build` и закоммитьте `build` и `admin/build`
вместе. Задача workflow `check-build` завершается с ошибкой, если они устарели. Source maps не коммитятся.

**Dependabot** раз в месяц предлагает обновления. Патч-обновления (и минорные обновления dev-зависимостей)
автоматически сливаются, если пройдены проверки, обязательные для `main`. Dependabot не может пересобрать
закоммиченную сборку, поэтому `check-build` не сравнивает её в pull request-ах от Dependabot. Вместо этого задача
после каждого push в `main` `build` и `admin/build` пересобирает их и коммитит, если они изменились. Для workflow
нужен секрет `AUTO_MERGE_TOKEN`: персональный токен доступа с тонкой настройкой прав для этого репозитория с разрешениями
„Contents“ и „Pull requests“ (чтение и запись). Мажорные обновления MUI, React и `@types/node`
игнорируются: `@iobroker/adapter-react-v5` требует MUI 6 и React 18, а адаптер поддерживает Node.js 22.

**Релизы:** `npm run release minor` (или `patch`, `major`) выполняется с `--yes` без уточняющих вопросов. Он переносит
записи в разделе `WORK IN PROGRESS` changelog-а в новую версию, обновляет `package.json` и `io-package.json`,
собирает, коммитит, ставит тег и пушит. Тег запускает задачу `deploy`, которая публикует пакет в npm через Trusted Publishing
(без npm-токена; на npmjs.com доверенный издатель (Trusted Publisher) должен разрешать „npm publish“) и
создаёт GitHub-релиз. Перед этим остановите `dev-server watch`: релиз запускает `npm run build`.

Автоматический перевод новостей портит примеры кода и специальные термины. Поэтому новости следующей версии
нужно написать вручную непосредственно перед релизом, как запись `NEXT` в `common.news` из `io-package.json`, на всех
языках, и запускать релиз с `--all` (`npm run release minor -- --yes --all`): он переименовывает `NEXT` в новую
версию, ничего не переводит и переносит незакоммиченное изменение в коммит релиза. Сами `NEXT` не
коммитьте: схема `io-package.json` допускает там только версии, иначе тесты пакета завершатся с ошибкой.

| Путь                                | Содержание                                                                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.ts`                       | Адаптер: загружает диаграммы, подписывается на входы, перезапускает диаграмму при её сохранении                                                             |
| `src/lib/chart-model.ts`            | Модель диаграммы (общая для адаптера и редактора) и парсер подписей переходов                                                                               |
| `src/lib/chart-runtime.ts`          | Выполнение диаграммы с помощью XState                                                                                                                       |
| `src/lib/chart-validation.ts`       | Проверка условий, действий и функциональных блоков                                                                                                          |
| `src/lib/chart-analysis.ts`         | Статическая проверка диаграммы: недостижимые состояния, переходы, которые никогда не срабатывают, неиспользуемые переменные, места использования переменных |
| `src/lib/chart-codegen.ts`          | Код, который показывает „Code anzeigen“ в редакторе                                                                                                         |
| `admin/src/`                        | Редактор (React, React Flow, CodeMirror)                                                                                                                    |
| `admin/tab_m.html`, `admin/tab.css` | Страница вкладки админки, в которую загружается редактор                                                                                                    |