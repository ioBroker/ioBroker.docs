---
chapters: {"pages":{"en/adapterref/iobroker.eufy-next/README.md":{"title":{"en":"ioBroker.eufy-next"},"content":"en/adapterref/iobroker.eufy-next/README.md"},"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md"},"en/adapterref/iobroker.eufy-next/CLAUDE.md":{"title":{"en":"ioBroker.eufy-next — development notes"},"content":"en/adapterref/iobroker.eufy-next/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.eufy-next/DEVELOPMENT.md
title: Разработка
hash: ovljeqxamiEQ1MGZx8462FG/ECYEdgKVyUYCRgCZGkg=
---
# Разработка

Заметки для контрибьюторов. Пользовательская документация: [README.md](/#/adapters/eufy-next) (английский) и [doc/de/README.md](https://github.com/Exc3pt10n/ioBroker.eufy-next/blob/main/doc/de/README.md) (немецкий).

## Установка и проверки

```bash
npm install
npm run build
npm run lint && npm run check
npm test                   # unit + package tests
npm run test:integration   # adapter in a real js-controller test instance (Node.js >= 24.5)
```

## Архитектура

- `src/main.ts` - вход в систему (2FA/captcha через состояния `auth.*` и `sendTo` из административного интерфейса), хранилище сессий и push-уведомлений в каталоге данных экземпляра, события SDK → состояния, запись состояний → SDK.
- `src/lib/mapping.ts` - чистое отображение манифеста устройства SDK (`dev.describe()`) в объекты ioBroker. Кода для отдельных моделей нет: устройства и возможности, добавленные в SDK, появляются только благодаря манифесту.
- `src/lib/livestream.ts` - go2rtc как сервер воспроизведения; ffmpeg передает в него кадры `camera.live()` по RTSP.

## Тесты

- `test/mapping.test.mjs` применяет отображение к синтетическому устройству, которое имеет **все** возможности установленного SDK (включая правила ролей и атрибутов из списка ролей ioBroker), поэтому каждый новый релиз SDK проверяется автоматически.
- `test/livestream.test.mjs` охватывает конфигурацию go2rtc, URL, аргументы ffmpeg и жизненный цикл сессии.
- `test/integration.js` запускает адаптер в настоящем js-controller. Второй набор тестов подменяет SDK на `test/fixtures/fake-sdk.mjs` (через хук модуля Node): облако поддельное, но объекты устройств являются настоящими объектами возможностей SDK. Тесты охватывают вход с 2FA, дерево объектов, обновления состояний в реальном времени, события, команды и прямую трансляцию с настоящими go2rtc и ffmpeg.

## Релизы

См. [CLAUDE.md](/#/docs/adapterref/iobroker.eufy-next/CLAUDE.md) (версионирование, процесс выпуска, распространение через npm).