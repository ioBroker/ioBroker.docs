---
chapters: {"pages":{"en/adapterref/iobroker.eufy-next/README.md":{"title":{"en":"ioBroker.eufy-next"},"content":"en/adapterref/iobroker.eufy-next/README.md"},"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md"},"en/adapterref/iobroker.eufy-next/CLAUDE.md":{"title":{"en":"ioBroker.eufy-next — development notes"},"content":"en/adapterref/iobroker.eufy-next/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.eufy-next/CLAUDE.md
title: ioBroker.eufy-next - заметки по разработке
hash: G5fE+9PDWK13wkqQsb939Gm0qSHKvfjxNBNEUHMC30s=
---
# Заметки для разработчиков ioBroker.eufy-next

Адаптер ioBroker для устройств Anker eufy, основанный на `@mega-yfue/eufy-sdk` (только ESM, Node.js ≥ 24.5).
Адаптер написан на TypeScript и компилируется в CommonJS (`build/`), SDK подключается через `await import(...)`.

## Архитектура

- `src/main.ts`: вход в систему (2FA/captcha через состояния `auth.*` и `sendTo` из интерфейса администратора), хранилище сессии и push в каталоге данных экземпляра, события SDK → состояния, запись состояний → SDK.
- `src/lib/mapping.ts`: чистое преобразование манифеста SDK (`dev.describe()`) в объекты ioBroker. **Никакого кода для отдельных моделей** - новые устройства и возможности должны появляться только через манифест.
- Одно свойство может обеспечивать чтение в нескольких возможностях; `propertyChanged` должен обновлять их все. (SDK 0.6 сам разрешает прежний случай `battery`: устройство с `lock` имеет `lock.battery` и не имеет `battery.level`.)
- Начиная с SDK 0.7, большинство настроек, их варианты и их передача по протоколу берутся из описания продукта, которое SDK загружает из облака eufy (`things`, хранится в `session.json`). Без него манифест неполон, поэтому `removeStaleObjects` не должен запускаться (`hasDescription()`); такое устройство настраивается повторно после следующего опроса (не более 3 раз). Тесты строят описания из каталога SDK (`test/fixtures/things.mjs`). `eufy.getDevices()` пробуждает батарейные камеры: вызывайте его только при входе в систему.
- SDK 0.5.x описывает запись как `stateful` (с `reflects`) только тогда, когда устройство сообщает значение; в остальных случаях - как `momentary` без `reflects` (слепая запись, например `camera.setImageFlipped` на T8142). Адаптер создает для неё состояние команды - это задумано, не «исправляйте» это.
- `src/lib/livestream.ts`: go2rtc (go2rtc-static) как сервер плеера, ffmpeg передает в него `camera.live()` через RTSP. go2rtc принимает push только для потоков, настроенных при его запуске (`register()` заранее, иначе нужен перезапуск). Видео копируется; аудио всегда кодируется в AAC, потому что мультиплексору RTSP нужна конфигурация AAC в заголовке, которая в сыром потоке ADTS появляется только позже. Сырой вход ffmpeg использует временные метки по настенным часам и поэтому требует кадры в реальном времени (тесты воспроизводят файлы со скоростью 15 кадров/с). Конфигурация go2rtc (пароль RTSP, ключ TLS) помещается в файл с правами 0600 в каталоге данных экземпляра и никогда не передается в командной строке. Настройки веб-сервера плеера используют стандартные имена ioBroker `port`, `bind`, `secure`, `certPublic`, `certPrivate` (REVIEW\_CHECKLIST ioBroker.repositories); `migrateConfig()` переносит имена до версии 0.8.0 (`liveApiPort`, `liveHttps`, `liveCert*`) один раз. При указанном адресе `bind` адаптер и ffmpeg обращаются к go2rtc по этому адресу, а не по 127.0.0.1. `livestream.active`/`url` устанавливаются только после того, как go2rtc сообщит о производителе потока (`ready` → `hasProducer`); до этого плеер получает ошибку "streams: unknown error". ffmpeg использует короткое зондирование (`-probesize`/`-analyzeduration`), поэтому камеры с батарейным питанием и низкой частотой кадров запускаются быстро. Запуск, который так и не стал воспроизводимым, записывает причину в `livestream.error`. Интеграционный тест запускает фейковую камеру с 3 кадрами/с, чтобы покрыть этот случай. Камеры с батарейным питанием передают звук пачками; браузерный плеер (MSE) замораживает картинку, пока в аудиодорожке нет данных, поэтому `LiveSession` заполняет паузы тишиной с реальной частотой кадров (беззвучный блок AAC-LC mono `01 18 20 07` под ADTS-заголовком камеры; 0xD5 для G.711). Интеграционный тест использует `FAKE_SDK_AUDIO=sparse`; воспроизведение в Chromium (playwright) показало, что `currentTime` остается равным 0 без заполнения.
- Каждое устройство имеет `info.available` (`indicator.reachable`) и инвертированный `info.unreachable` (`indicator.maintenance.unreach`, требуется детектором типов); оба задаются через `setAvailable()`.
- `common.declareUsedResources: true`: адаптер сам регистрирует порты go2rtc (`usedPorts()` в livestream.ts: плеер, RTSP, WebRTC TCP+UDP, внутренний HTTP-порт в режиме HTTPS) после создания объекта сервера go2rtc, с защитой `supportsFeature('CONTROLLER_USED_RESOURCES')` и try/catch. Поддерживайте `usedPorts()` в соответствии с `go2rtcConfig()`.
- SDK отклоняет непроверенные пути записи исключением - это задумано; адаптер записывает предупреждение в лог и продолжает работу.
- Роли соответствуют списку ролей ioBroker (stateroles.md): без голых `level.mode`/`value.mode`; `value.*` только для числовых значений, доступных только для чтения; `level.*`/`switch` доступны для чтения и записи. `test/mapping.test.mjs` обеспечивает это для каждого состояния, которое может создать SDK.
- Сообщения лога пишутся на английском. Тексты администратора находятся в `admin/i18n/<lang>/translations.json` (11 языков).
- Фоновые промисы проходят через `this.bg(...)` (записывает отказ в лог); таймеры используют `this.setTimeout` адаптера.
- Правила проверки репозитория ioBroker: не использовать простые `setTimeout`/`clearTimeout` и самописные промисы sleep в `src/` (используйте таймеры адаптера; `node:timers` только как документированный запасной вариант при выгрузке), не использовать `process.env`, не указывать команды установки в `README.md`, `.commitinfo` в `.gitignore`. Путь к ffmpeg: сначала настроенный путь, затем встроенный `ffmpeg-static`, иначе обычный `ffmpeg`.

## Тесты

- `npm test` = модульные тесты (`test/mapping.test.mjs` для всех возможностей установленного SDK, `test/livestream.test.mjs`) + тест пакета.
- `npm run test:integration`: настоящий js-controller; второй набор заменяет SDK через хук модуля на `test/fixtures/fake-sdk.mjs` (облако-заглушка, реальные объекты возможностей SDK; фейковая камера воспроизводит H.264/AAC, созданные с помощью ffmpeg-static, как прямую трансляцию; go2rtc и ffmpeg запускаются по-настоящему). Требуется Node.js 24.

## Версионирование

Каждое изменение, которое будет слито, повышает версию адаптера **один раз на pull request** (семантическое версионирование, пока версия < 1.0): новая функция - minor, исправление ошибки - patch, несовместимое изменение - minor с пометкой **Breaking** в журнале изменений. Чисто внутренние изменения инструментов разработки без влияния на пользователей (рабочие процессы CI, тесты, конфигурация линтера, `CLAUDE.md`) не требуют новой версии.

Обновляйте каждый раз:

- `package.json` и `package-lock.json` (`version`, в файле блокировки вверху и в разделе `packages[""]`)
- `io-package.json`: `common.version` и новая запись в начале `common.news` на всех 11 языках (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn); храните **не более 7 записей** и только те версии, которые существуют в npm
- `README.md`: раздел `### X.Y.Z (YYYY-MM-DD)` в начале журнала изменений, записи **на английском языке** в виде `- (Exc3pt10n) …`. README должен быть только на английском языке (проверка репозитория ioBroker); немецкое описание `doc/de/README.md` и обновляется при добавлении новых функций. Старые записи журнала изменений можно перенести в `CHANGELOG_OLD.md`.

### Выпускать

Релизы создаются из центрального воркфлоу в [Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows), который подключается в `.github/workflows/test-and-release.yml` через `@v1` (имя файла такое, какое ожидает проверщик репозиториев ioBroker, и такое, с которым настроена доверенная публикация npm). После слияния в `main` запускаются все проверки; только если они успешны и у версии из `package.json` ещё нет тега, задача релиза создаёт:

- аннотированный тег `vX.Y.Z`,
- GitHub-релиз с примечаниями из журнала изменений README и собранным `iobroker.eufy-next-X.Y.Z.tgz`,
- после чего `npm-publish.yml` публикует именно этот `.tgz` в npm (доверенная публикация, без токена).

Никогда не создавайте и не отправляйте теги, релизы или версии npm самостоятельно, особенно при повышении версии в ветке функции. Слияние без повышения версии (например, только инструменты) не создает релиз.

`release-guard` проверяет эти правила: если pull request изменяет поставляемые файлы (`files`/`main` из `package.json`, `io-package.json`, `src/`) или зависимости времени выполнения (также только в файле блокировки, например через `npm audit fix`), версия должна быть повышена и полностью зафиксирована.

## Распространение через npm

Адаптер распространяется через npm (параметр `npm-package: true` центрального рабочего процесса) и находится в репозитории ioBroker _latest_; стабильная версия пока не запрашивается - решение принимает владелец.

- Скрипта `prepare` **нет**: пользователи получают собранный пакет, сборка выполняется только в CI.
- `common.nogit` задан в `io-package.json` (сборки нет в репозитории).
- `@iobroker/testing` остаётся актуальным (6.x), `admin` как глобальная зависимость - не ниже 7.6.20.
- Все, что нужно для сборки, находится в `devDependencies`.
- Установка: `iobroker url iobroker.eufy-next` или Admin → пользовательский URL → вкладка npm. Для тестировщиков без версии в npm: `.tgz` из GitHub-релиза. Установка из `tarball/main` больше не работает.

Перед pull request изучите замечания проверки репозитория ioBroker:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.eufy-next <branch>
```

## Автоматические тесты (GitHub Actions)

`.github/workflows/test-and-release.yml` следует стандарту ioBroker: `check-and-lint` (`ioBroker/testing-action-check@v2`: проверка типов, линтинг, тесты пакета), `adapter` (центральный рабочий процесс: сборка, тесты, интеграционный тест и тест установки, аудит, защита релиза, релиз), `adapter-tests` (`ioBroker/testing-action-adapter@v1`, Node 24/26 в Linux, Windows и macOS) и `deploy` (публикация в npm после релиза). Node 22 не тестируется: SDK требует Node.js ≥ 24.5.

Обязательные проверки в защите ветки `main`: `adapter / ci-result` и `check-and-lint`.

Ошибки в центральном рабочем процессе относятся в репозиторий `Exc3pt10n/ioBroker-workflows`.

## Перед отправкой (push)

```bash
npm run lint && npm run check && npm test && npm run build
npm run test:integration   # for changes to src/main.ts, the livestream or the mapping
```

Запустите `release-guard` локально (с клоном ioBroker-workflows рядом с этим репозиторием):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```