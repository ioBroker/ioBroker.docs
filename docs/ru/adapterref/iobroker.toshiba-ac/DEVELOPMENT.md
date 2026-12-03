---
chapters: {"pages":{"en/adapterref/iobroker.toshiba-ac/README.md":{"title":{"en":"ioBroker.toshiba-ac"},"content":"en/adapterref/iobroker.toshiba-ac/README.md"},"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md
title: Разработка
hash: oBWIZw/fJRTmyW0k5QU4Xan3ei1GGtOnSFPZaWw9Mbc=
---
# Разработка

Заметки для участников. Документация для пользователей: [README.md](/#/adapters/toshiba-ac).

## Установка и проверки

```bash
npm install
npm run lint               # ESLint / Prettier (ioBroker configuration)
npm test                   # unit tests (node:test) and package tests (@iobroker/testing)
npm run test:integration   # adapter in a real js-controller test instance
```

Простой адаптер на JavaScript без этапа сборки: `main.js` и `lib/` поставляются как есть.

## Структура

| Файл                                         | Цель                                                                                                        |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `main.js`                                    | Адаптер: объекты, обработка состояний, опрос, команды                                                       |
| `lib/httpApi.js`                             | REST API облачного сервиса Toshiba Home AC Control (вход, список устройств, регистрация, энергопотребление) |
| `lib/iotHub.js`                              | Подключение к Azure IoT Hub (MQTT): обновления в реальном времени и команды                                 |
| `lib/fcuState.js`                            | Кодирование и декодирование 19-байтового состояния блока                                                    |
| `lib/features.js`                            | Поддерживаемые функции для каждого блока (`MeritFeature`, идентификатор модели)                             |
| `admin/jsonConfig.json`, `admin/i18n/*.json` | Настройки экземпляра; тексты переводятся в `admin/i18n/<lang>.json` (на все 11 языков ioBroker)             |

## Версионирование

Каждое изменение, которое будет слито, повышает версию адаптера **один раз на каждый pull request**
(семантическое версионирование, пока версия < 1.0):

| Изменение                                    | Версия                                                |
| -------------------------------------------- | ----------------------------------------------------- |
| Новая функция                                | Минорная: 0.2.0 → 0.3.0                               |
| Исправление ошибки, небольшое улучшение      | Патч: 0.2.0 → 0.2.1                                   |
| Несовместимое изменение (настройки, объекты) | Минорная, помечается **Breaking** в журнале изменений |

Изменения только в инструментах разработки (рабочие процессы CI, тесты, конфигурация линтера, `DEVELOPMENT.md`, `CLAUDE.md`)
не требуют новой версии.

Обновляется в каждом релизе:

- `package.json` и `package-lock.json` (`version`, в файле блокировки вверху и в разделе `packages[""]`)
- `io-package.json`: `common.version` и новая запись вверху `common.news` на всех 11 языках
  (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn). Храните **не более 7 записей** и только версии, которые существуют в npm.
- `README.md`: раздел `### X.Y.Z (YYYY-MM-DD)` в начале журнала изменений, записи на английском в стиле
  `- (Exc3pt10n) …`. Текст релиз-нот берётся из этого раздела. Более старые записи переносятся в `CHANGELOG_OLD.md`.

Если pull request дополняется до слияния, он сохраняет это одно повышение версии (при необходимости повысьте патч до минорной). После слияния следующее изменение начинает новое повышение.

## Выпускать

Релизы создаются автоматически центральным рабочим процессом из
[Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows), включённым в `.github/workflows/test-and-release.yml` через `@v1` (имя файла в том виде, в котором его ожидают проверщик репозитория ioBroker и доверенная публикация npm). После слияния в `main` запускаются все проверки; только если они проходят и у версии из
`package.json` ещё нет тега, задание релиза создаёт:

- аннотированный тег `vX.Y.Z`,
- GitHub-релиз с нотами из журнала изменений README и упакованным `iobroker.toshiba-ac-X.Y.Z.tgz`,
- затем задание `deploy` публикует именно этот `.tgz` в npm (`npm-publish.yml`, доверенная публикация, без токена).

Никогда не создавайте и не отправляйте теги, релизы или версии npm самостоятельно, особенно повышение версии в ветке с функцией. Тег, созданный локально по ошибке, удаляется командой `git tag -d vX.Y.Z`. Слияние без повышения версии (например, только инструменты) не создаёт релиз.

`release-guard` проверяет эти правила в каждом pull request: если pull request меняет поставляемые файлы
(`files`/`main` из `package.json`, `io-package.json`) или runtime-зависимости (также только в файле блокировки, например через `npm audit fix`), версия должна быть повышена и указана везде.

## Распространение через npm

Адаптер распространяется через npm (параметр `npm-package: true` в центральном рабочем процессе):

- Скрипт `prepare` **отсутствует**.
- `common.nogit` задаётся в `io-package.json`.
- `@iobroker/testing` остаётся актуальным (6.x), `admin` как глобальная зависимость - не ниже 7.6.20.
- Установка из GitHub (`…/tarball/…`) больше не поддерживается.

Разовые шаги для сопровождающего при первой публикации пакета:

1. После первого релиза опубликуйте `.tgz` из GitHub-релиза вручную один раз
   (`npm publish iobroker.toshiba-ac-X.Y.Z.tgz --access public`). Доверенную публикацию можно настроить только после того, как пакет существует; задание `deploy` пропускает версии, которые уже существуют.
2. npmjs → пакет → Settings → Trusted publishing: GitHub Actions, владелец `Exc3pt10n`, репозиторий
   `ioBroker.toshiba-ac`, рабочий процесс `test-and-release.yml`.
3. Защита ветки `main`: обязательные проверки `adapter / ci-result` и `check-and-lint`.

Перед pull request проверьте замечания проверщика репозитория ioBroker:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.toshiba-ac <branch>
```

и запустите `release-guard` локально (с клоном ioBroker-workflows рядом с этим репозиторием):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```

## Автоматические тесты (GitHub Actions)

`.github/workflows/test-and-release.yml` следует стандартной структуре ioBroker:

- `check-and-lint`: `ioBroker/testing-action-check` (линтинг и тесты пакета)
- `adapter`: центральный рабочий процесс - тесты на Node 22 и 24, интеграционный тест, тест установки упакованного пакета, `npm audit --omit=dev`, `release-guard` (pull requests) и релиз (после слияния в `main`)
- `adapter-tests`: модульные и интеграционные тесты с `ioBroker/testing-action-adapter` на Node 22/24/26,
  Linux, Windows и macOS
- `deploy`: публикует новый релиз в npm
- Еженедельно: полная матрица центрального workflow (Linux + Windows, Node 22/24/26)

Обязательные проверки в защите ветки `main`: `adapter / ci-result` и `check-and-lint`.
Ошибки в самом центральном workflow относятся к `Exc3pt10n/ioBroker-workflows`.

При изменении минимальной версии Node.js обновите `engines` в `package.json`/`package-lock.json` и README (требования) одновременно.

## Язык

Код, сообщения журнала, имена объектов и документация пишутся на английском языке. Тексты в `io-package.json` (`titleLang`, `desc`, `news`) и переводы admin в `admin/i18n/*.json` требуют всех 11 языков ioBroker.