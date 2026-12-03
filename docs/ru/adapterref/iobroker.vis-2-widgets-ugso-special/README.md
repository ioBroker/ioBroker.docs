---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vis-2-widgets-ugso-special/README.md
title: ioBroker.vis-2-widgets-ugso-special
hash: fDs5ZbLHKL34AytM5IGv228+c/9tRV16ohJvzIJvJFo=
---
# ioBroker.vis-2-widgets-ugso-special

UGSo Special добавляет анимированные SVG-линии и узлы суммирования в ioBroker VIS 2. [Документация на немецком языке](doc/de/README.md)

## Требования

Node.js 22 или новее и ioBroker VIS 2.

## Установка

Установите **UGSo Special** через официальную страницу **Адаптеры** в ioBroker Admin, как только она станет доступна в выбранном вами репозитории. Не устанавливайте из GitHub или по пользовательскому URL. Пакет npm называется `iobroker.vis-2-widgets-ugso-special`. Для существующей установки экспортируйте проект VIS 2 перед сменой пакета. Установите новый пакет, перезапустите VIS 2 и проверьте проект, прежде чем удалять старый пакет. Идентификаторы шаблонов виджетов и внутреннее имя федерации сохраняются для существующих проектов.

После установки откройте **UGSo Special** в палитре виджетов VIS 2. Доступные версии см. на [странице релизов](https://github.com/rockbaer2007/ioBroker.vis-2-widgets-ugso-special/releases).

## Виджеты

Редактор виджетов и тексты во время выполнения поддерживают все одиннадцать языков ioBroker: английский, немецкий, испанский, французский, итальянский, нидерландский, польский, португальский, русский, украинский и упрощенный китайский. VIS 2 выбирает текущий язык; неизвестные языки переключаются на английский. Дополнительные переводы выполнены с помощью ИИ, проверка носителями языка приветствуется.

- **SVG-Line** считывает состояние ioBroker и рисует прямой, прямоугольный или проходящий через промежуточные точки маршрут. Настройте наконечники стрелок, цвета, длину штрихов и длительность цикла. Положительное значение анимирует движение вперед, отрицательное меняет направление, а ноль останавливает анимацию. Скорость может быть фиксированной или пропорциональной абсолютному значению входа.
- **SVG LineBox** - это круглый узел. Выберите до четырех входных линий и две выходные. Узел суммирует входные значения и необязательное корректирующее состояние, затем передает сумму на выходные линии. Он также может записать сумму во время выполнения VIS в существующее доступное для записи числовое состояние `0_userdata.0`. Если выбранный вход отсутствует, сумма блокируется до тех пор, пока он не станет доступен.

В редакторе перетащите желтый маркер конечной точки, чтобы прикрепить линию к узлу или другой линии. Линия со стрелкой не может использовать эту конечную точку для визуальной стыковки. Выбор входов и выходов LineBox управляет маршрутизацией значений независимо от стыковки.

Инструкции для разработчиков и по выпуску релизов: [DEVELOPMENT.md](DEVELOPMENT.md).

## Changelog

<!-- Add the next release notes below this marker. -->
### 0.1.40 (2026-11-29)

- Declare Node.js 22 or newer in the package metadata.
- Move developer and release instructions into separate English and German documents.
- Use a stable controller for CI; 0.1.39 remained unpublished after its test fixture failed with a development controller.
- Preserve widget code, configuration and existing VIS projects.

### 0.1.38 (2026-11-25)

- Correct shared ESLint dependencies, release plugins and editor schema matching.
- Add a seven-day npm update cooldown, protect Node type major versions and stagger Dependabot checks.
- Preserve existing widget settings and VIS projects; keep dependency merges manually reviewed.

### 0.1.37 (2026-11-24)

- Adopt the shared ioBroker ESLint/Prettier configuration and release-script with its ioBroker plugin.
- Add monthly Dependabot checks, editor JSON schemas and compatible dependency ranges.
- Preserve widget templates, stored configuration and existing VIS projects.

### 0.1.36

- Add all nine previously missing widget language files in both source and build output, addressing checker W5603.
- Verify all eleven languages, 56 identical keys per dictionary and real browser language loading.
- Preserve existing widget IDs, settings and project data.

### 0.1.35

- Add complete German and English labels, options, help texts and runtime tooltips through VIS 2 i18n, with English fallback.
- Move German documentation to `doc/de`, remove GitHub installation instructions and document installation through Admin.
- Keep widget IDs, stored configuration keys, option values and existing projects compatible.
- Add translation, project compatibility and object export checks.

### 0.1.34

- Complete all eleven catalogue changelog languages and remove duplicate/unpublished news entries.
- Add linting and ioBroker package validation to CI; use the official deployment action with trusted publishing.
- Declare the React runtime dependencies explicitly. Widget IDs, configuration and VIS projects are unchanged.

Older entries: CHANGELOG_OLD.md.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 UGSo-Software <rockbaer2007@live.de>