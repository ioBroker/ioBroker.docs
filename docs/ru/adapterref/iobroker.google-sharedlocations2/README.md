---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.google-sharedlocations2/README.md
title: ioBroker.google-sharedlocations2
hash: Ohx++bmtiKVqWvAEt1rBNBBsYRY3tTWsGF4vI01joKo=
---
![Логотип](../../../en/adapterref/iobroker.google-sharedlocations2/admin/google-sharedlocations2.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.google-sharedlocations2.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.google-sharedlocations2.svg)
![Количество установок](https://iobroker.live/badges/google-sharedlocations2-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/google-sharedlocations2-stable.svg)
![NPM](https://nodei.co/npm/iobroker.google-sharedlocations2.png?downloads=true)
![Тестирование и выпуск](https://github.com/Garfonso/ioBroker.google-sharedlocations2/workflows/Test%20and%20Release/badge.svg)

# ioBroker.google-sharedlocations2

## адаптер google-sharedlocations2 для ioBroker

Делитесь своим местоположением с ioBroker через Google Maps. Для этого вам следует создать отдельный аккаунт Google, то есть аккаунт для вашей установки ioBroker. НЕ используйте свой личный аккаунт.

### Конфигурация

В настройках вы можете ввести учетные данные аккаунта Google, созданного вами для ioBroker, и адаптер сделает все остальное за вас. **НЕ** вводите данные своего **личного** аккаунта.

Затем поделитесь своим местоположением с мобильного устройства (и учетной записи) с этой учетной записью iobroker-google-account. Адаптер прочитает предоставленное местоположение и создаст состояния в ioBroker для каждого пользователя, поделившегося своим местоположением с учетной записью Google.

Вы можете настроить интервал опроса. Но значения меньше 1 минуты будут игнорироваться, чтобы избежать блокировки со стороны Google.

Если вы не хотите вводить имя пользователя и пароль, это возможно, подробнее читайте [ниже](#use-a-cookie) .

### Используйте cookie

Иногда возникают проблемы со входом в систему. Поскольку адаптер просто открывает браузер и пытается войти (но делает это, по сути, «вслепую», полагаясь на уже имеющуюся информацию), это может не сработать, и я мало что могу сделать. Иногда вы можете получить предупреждение о новом входе в систему. Иногда вам придется повторно войти в систему с помощью двухфакторной аутентификации. Если вы столкнетесь с такой проблемой, скопируйте действительный файл cookie для google.com в состояние `google-sharedlocations2.0.info.currentCookies` из реального браузера.

Вы даже можете оставить поля «имя пользователя» и «пароль» пустыми в конфигурации, и тогда адаптер будет стараться поддерживать работу этого cookie-файла на максимально возможном уровне (аналогично моей версии старого адаптера google-sharedlocations-Adapter), не пытаясь войти в систему (но время от времени используя браузер для загрузки всей страницы, это, кажется, помогает оставаться авторизованным).

### Chrome

Адаптер загружает собственный Chrome. Если он не запускается в вашей системе, укажите путь к другому Chrome или Chromium в настройках входа. На 32-битной ARM загрузить Chrome невозможно, поэтому установите Chromium с помощью менеджера пакетов вашей системы. Адаптер находит его в `/usr/bin` самостоятельно.

### Неудачные попытки входа

Чтобы защитить вашу учетную запись, адаптер прекращает ввод пароля после 4 неудачных попыток входа подряд. При этом он по-прежнему пытается обновить cookie в браузере, для чего пароль не нужен. Чтобы начать новый вход, установите состояние `google-sharedlocations2.0.info.currentCookies` в пустую строку или перезапустите адаптер.

Данный адаптер никак не связан с Google. Использование этого адаптера может нарушать Условия использования Google. Используйте на свой страх и риск.

Авторские права и товарные знаки Google являются собственностью Google.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (Garfonso/Claude) updated puppeteer to 26.3 and @iobroker/adapter-core to 3.5.
* (Garfonso/Claude) fences now have the role sensor.presence, so visualizations and voice assistants can recognize them as presence sensors. Existing fences are updated.
* (Garfonso/Claude) added a setting for the path to Chrome or Chromium. On 32-bit ARM an installed Chromium is used automatically.
* (Garfonso/Claude) if Chrome cannot start because a system library is missing (typical for Docker), the log now names the library and what to do.
* (Garfonso/Claude) the login page is recognized by its host name, so other Google pages that only mention the login in their address are not mistaken for it.
* (Garfonso/Claude) fixed: stopping the adapter during a login ends the login. Before, closing the browser looked like a failed login and could start the next one. An error while closing the browser no longer blocks all later logins.
* (Garfonso/Claude) the screenshot of the login browser is deleted as soon as the login works. Before, only the states were cleared and the file, which can show account data, stayed.
* (Garfonso/Claude) the password is only entered once per login attempt and not anymore after 4 failed logins in a row, to protect the account. Clearing info.currentCookies or restarting the adapter starts a new login.
* (Garfonso/Claude) fixed: the login failed if Google already knew the account and offered it for selection, because the adapter then waited for a button that only exists after typing in the username.
* (Garfonso/Claude) fixed: new cookies from the browser are checked before they are stored. Before, a refresh or login that did not really work could overwrite cookies that were still fine.
* (Garfonso/Claude) switched from ESLint and Prettier to Oxlint and Oxfmt with the shared @iobroker/ox-config. This also brings TypeScript 7.1, and tsx replaces ts-node for the unit tests.
* (Garfonso/Claude) removed a leftover oversized copy of the logo, which made the npm package about 40% bigger for nothing.

### 0.5.2 (2026-12-14)
* (Garfonso/Claude) fixed: a single answer from Google without shared locations no longer starts a cookie refresh. Only three of them in a row count as "not logged in" now, single ones happen while the cookies are fine (issue #70).
* (Garfonso/Claude) running without username and password is a supported setup, so it is no longer reported as a warning on every failed cookie refresh.
* (Garfonso/Claude) updated @iobroker/testing to 6.3.5. Older versions make all CI runs fail.
* (Garfonso/Claude) updated puppeteer to 26.x, which brings Chrome 159.
* (Garfonso/Claude) updated the remaining development dependencies (@iobroker/types 8, @iobroker/adapter-dev 2).

### 0.5.1 (2026-10-17)
* (Garfonso/Claude) fixed: after one failed login the adapter never tried to log in again and kept polling without being logged in until it was restarted. Login attempts are now retried with a growing delay.
* (Garfonso/Claude) fixed: a login confirmation that was not answered in time no longer overwrites working cookies.
* (Garfonso/Claude) cookies are only treated as a login if the Google session cookie is really there. Before, a few cookies for anonymous visitors were long enough to pass as valid.
* (Garfonso/Claude) a network outage no longer starts a login: errors like ERR_NAME_NOT_RESOLVED or "fetch failed" are recognized as "Google not reachable" and simply retried later.

### 0.5.0 (2026-09-29)
* (Garfonso/Claude) added settings for how long to wait for a Google login confirmation and for remote debugging of the login browser.
* (Garfonso/Claude) fixed several issues in the login: only google cookies are stored again, the faked user agent now matches the Chrome that is really used and login pages are no longer dumped to the console.
* (Garfonso/Claude) updated puppeteer and test dependencies.
* (Garfonso/Claude) internal cleanup of the cookie handling, no functional change.
* (Garfonso/Claude) fixed starting main.ts directly (for example from an IDE debug configuration), which failed with ERR_MODULE_NOT_FOUND.
* (Garfonso/Claude) fixed the automatic Chrome download, which failed with "require is not defined".
* (Garfonso/Claude) the adapter is now compiled to JavaScript instead of running the TypeScript sources directly, which avoids a whole class of module loading problems.

### 0.4.0 (2026-07-03)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
* (Garfonso) minor fixes and improvements.
* (Garfonso/Claude) added self heal if wrong chrome version is installed (e.g. after update of puppeteer).

### 0.3.6 (2026-04-25)
* (Garfonso) somehow the old improve cookie call does not work anymore (since switch to fetch). Don't see why. -> So we just run the browser once a day.
* (Garfonso) Login with browser no tries to clear cookies in browser, if normal login does not work.

## License
MIT License

Copyright (c) 2026 Garfonso <garfonso@mobo.info>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.