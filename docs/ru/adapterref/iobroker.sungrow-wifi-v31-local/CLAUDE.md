---
chapters: {"pages":{"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md":{"title":{"en":"ioBroker.sungrow-wifi-v31-local"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md":{"title":{"en":"Notes for further development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md
title: Notes for further development
hash: cmY4PTUEGuK+UrLHV9UutNld9X0QGkkOirTv5m12aOQ=
---
# Заметки для дальнейшей разработки

## Версионирование

Каждое изменение, которое пользователь замечает при работе с адаптером (функция, исправление ошибки, изменённые или удалённые точки данных, настройки), повышает версию адаптера **один раз на pull request** (Семантическое версионирование, пока версия < 1.0):

| Изменение                                                             | Версия                                                 |
| --------------------------------------------------------------------- | ------------------------------------------------------ |
| Новая функция                                                         | Minor: 0.6.0 → 0.7.0                                   |
| Исправление ошибки, небольшое улучшение                               | Patch: 0.6.0 → 0.6.1                                   |
| Несовместимое изменение (точки данных, тексты, настройки, требования) | Minor, отмечается как **Breaking** в журнале изменений |

Если в одном pull request несколько изменений, применяется наивысший уровень. Если pull request дополняется до слияния, он сохраняет это одно повышение (при необходимости поднимите его с patch до minor).

Исключение: чисто внутренние изменения инструментов разработки без влияния на пользователей (рабочие процессы CI, тесты, конфигурация линтера, документация, `CLAUDE.md`) не требуют новой версии.

Обновление вручную:

- `package.json` и `package-lock.json` (`version` в начале и под `packages[""]`),
- `io-package.json`: `common.version` и новая запись в начале `common.news` на всех 11 языках (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn); храните **не более 7 записей** и только версии, которые существуют на npm,
- `README.md`: раздел `### X.Y.Z (YYYY-MM-DD)` в начале журнала изменений с записями на английском `- (Exc3pt10n) …`, несовместимые изменения помечаются `**Breaking:**`. Примечания к выпуску формируются из него, поэтому не используйте заполнитель вроде `**WORK IN PROGRESS**` вместо версии. Старые записи переносите в `CHANGELOG_OLD.md`.
- Немецкое описание в `docs/de/README.md` поддерживается в актуальном состоянии с новыми функциями.

## Язык

- `README.md` полностью на английском (проверка репозитория ioBroker). `docs/de/README.md` - это немецкая пользовательская документация; ни один из них не содержит установку с GitHub или команды для разработчиков, они относятся к `DEVELOPMENT.md`.
- Тексты в коде пишутся на английском: сообщения журнала, имена объектов, тексты состояний, сообщения об ошибках, вывод `tools/`.
- Тексты в `admin/jsonConfig.json` и переводимые поля в `io-package.json` (`titleLang`, `desc`, новости) всегда содержат все 11 языков.
- Ответы сопровождающему в чате даются на немецком языке.

## Выпускать

Выпуски создаются автоматически центральным рабочим процессом из [Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows), подключённым в `.github/workflows/test-and-release.yml` через `@v1` (имя файла сохраняйте: проверка репозитория и npm Trusted Publishing зависят от него). После слияния в `main` запускаются все проверки; только если они успешны и у версии из `package.json` ещё нет тега, задание выпуска создаёт:

- аннотированный тег `vX.Y.Z`,
- релиз на GitHub с примечаниями из раздела журнала изменений в README и упакованным `iobroker.sungrow-wifi-v31-local-X.Y.Z.tgz` в качестве вложения,
- затем задание `deploy` (`npm-publish.yml`) публикует именно этот `.tgz` на npm (Trusted Publishing, без токена).

**Никогда** не создавайте и не отправляйте теги, релизы на GitHub или версии npm самостоятельно, особенно при повышении версии в feature-ветке. Удалить тег, созданный локально по ошибке, можно командой `git tag -d vX.Y.Z`. Слияние без повышения версии (например, только инструменты) релиз не создаёт.

`release-guard` в рабочем процессе проверяет эти правила: если pull request меняет поставляемые файлы (`admin/`, `lib/`, `main.js`, `io-package.json`, `tools/`), поля времени выполнения в `package.json` или пакеты времени выполнения в lock-файле (например, через `npm audit fix`), версия должна быть повышена и заполнена полностью.

Ошибки в самом центральном рабочем процессе относятся в `Exc3pt10n/ioBroker-workflows`.

## Распространение через npm

Адаптер распространяется через npm (`npm-package: true` в центральном рабочем процессе), а не (пока) через репозиторий ioBroker:

- Скрипта `prepare` нет; всё, что нужно только для разработки, находится в `devDependencies`.
- `common.nogit` задаётся в `io-package.json`; установка с GitHub (`tarball/main`, `tarball/release`) больше не документируется, ветка `release` больше не обновляется (`release-branch: ''`).
- `@iobroker/testing` остаётся актуальным (6.x), `admin` как глобальная зависимость - не ниже 7.6.20.
- Тестировщики без npm могут установить `.tgz` из релиза на GitHub: `iobroker url https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/releases/download/vX.Y.Z/iobroker.sungrow-wifi-v31-local-X.Y.Z.tgz`

Перед pull request проверьте репозиторий ioBroker с помощью repochecker:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local <branch>
```

## Автоматические тесты (GitHub Actions)

`.github/workflows/test-and-release.yml` следует стандартной структуре ioBroker:

- `check-and-lint`: `ioBroker/testing-action-check@v2` (линтинг, тесты пакета)
- `adapter`: центральный рабочий процесс (тесты на Node 22/24, интеграционный тест и тест установки, `npm audit --omit=dev`, `release-guard`, выпуск после слияния в `main`)
- `adapter-tests`: модульные и интеграционные тесты с `ioBroker/testing-action-adapter@v1` на Node 22/24/26 в Linux, Windows и macOS
- `deploy`: публикует на npm после выпуска
- еженедельно и через `workflow_dispatch`: полная матрица; `workflow_dispatch` на `main` также завершает прерванный выпуск

Обязательные проверки для защиты ветки `main`: `adapter / ci-result` и `check-and-lint`.

При изменении минимальной версии Node.js: обновите `engines` в `package.json`/`package-lock.json` и требования в `README.md` и `docs/de/README.md` одновременно.

## Проверки перед отправкой

```bash
npm run lint
npm test
npm run test:integration
```

Запустите release-guard локально (с клоном ioBroker-workflows рядом с этим репозиторием):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```