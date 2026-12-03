---
chapters: {"pages":{"en/adapterref/iobroker.kecontact/README.md":{"title":{"en":"ioBroker.kecontact"},"content":"en/adapterref/iobroker.kecontact/README.md"},"en/adapterref/iobroker.kecontact/kecontact.md":{"title":{"en":"Programmablauf – ioBroker.kecontact"},"content":"en/adapterref/iobroker.kecontact/kecontact.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.kecontact/README.md
title: ioBroker.kecontact
hash: Jxbkda10FalD1rg/F+2bvVENxpgf1TIWa7BFqeftkcA=
---
![Логотип](../../../en/adapterref/iobroker.kecontact/admin/kecontact.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.kecontact.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.kecontact.svg)
![Количество установок](https://iobroker.live/badges/kecontact-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/kecontact-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/kecontact/svg-badge.svg)
![NPM](https://nodei.co/npm/iobroker.kecontact.png?downloads=true)
![Тестирование и выпуск](https://github.com/Sneak-L8/ioBroker.kecontact/workflows/Test%20and%20Release/badge.svg)

# ioBroker.kecontact

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер ioBroker для KEBA KeContact P20 или P30 и настенной приставки BMW i.

Управляйте зарядной станцией, используя протокол UDP, и применяйте автоматическую регулировку, например, для зарядки вашего автомобиля от избытка энергии фотоэлектрических панелей и аккумуляторных батарей.

## Установить

Установите этот адаптер через административную панель ioBroker:

1. Откройте диалоговое окно конфигурации экземпляра.
2. Введите IP-адрес вашей настенной приставки KEBA KeContact.
3. Введите состояния счетчиков энергии для автоматической работы фотоэлектрических систем или ограничения мощности, а также необходимые данные для аккумуляторных батарей.
4. Сохраните конфигурацию.
5. Запустите адаптер

## Конфигурация

### IP-адрес KeContact

Это IP-адрес вашей настенной приставки KEBA KeContact или BMW i. Поддерживается комбинация с Keba KeContact S10 (устройство переключения фаз).

### Проверка прошивки

Поддержка прекращена после внесения изменений в веб-сайт Keba.

### Пассивный режим

Активируйте эту опцию, если вы хотите управлять своей настенной батареей самостоятельно и не хотите, чтобы адаптер выполнял какие-либо автоматические действия. В этом случае все последующие параметры, касающиеся автоматической работы солнечных батарей и ограничения мощности, будут игнорироваться.

### Последующая настенная коробка

Активируйте эту опцию, если это дополнительный блок Wallbox в вашей среде. В настоящее время активно управлять можно только одним блоком Wallbox. Для всех остальных (отдельных экземпляров) необходимо включить эту опцию, поскольку только один экземпляр может получать широковещательные сообщения. Этот блок Wallbox/экземпляр будет работать в пассивном режиме.

### сессии зарядки нагрузки

Вы можете включить эту опцию, чтобы периодически загружать последние сеансы зарядки (30) из вашего настенного зарядного устройства. ВНИМАНИЕ пользователям версии 1.1.1 и ниже: вам необходимо включить эту опцию, чтобы продолжать получать данные о сеансах зарядки!

### Интервал обновления

Это интервал в секундах, с которым следует запрашивать у настенного зарядного устройства новые значения параметров зарядки.

Значение по умолчанию составляет 10 минут, что обеспечивает хороший баланс между нагрузкой на KeConnect и актуальностью информации в ioBroker.

### Автоматика для фотоэлектрических систем

Для зарядки вашего автомобиля в соответствии с избытком энергии (например, от фотоэлектрических панелей) вы также можете определить состояния, которые представляют собой избыток и потребление основной электроэнергии из сети. Эти значения используются для расчета силы тока, которая может быть использована для зарядки. Дополнительные значения вы можете определить

- состояние для переключения фаз зарядки 1p/3p или с использованием порта X2 Keba Kecontact (с Keba KeContact S10 или любым другим контактором).
- Это состояние определяет текущую мощность аккумуляторной батареи, поэтому фотоэлектрические системы будут использовать её дополнительно для зарядки вашего автомобиля.
- возможность ограничить мощность аккумуляторной батареи до режима зарядки с минимальным энергопотреблением.
- Переключите параметр X1, если хотите использовать вход X1 от зарядной станции для управления зарядкой: на полной мощности или автоматически с помощью фотоэлектрической системы.
- другой минимальный ток, отличный от стандартных 6 А (требуется, например, только для Renault Zoe).
- Значение потребляемой мощности сети, которое может быть использовано для начала зарядки (это означает, что зарядка начнется, даже если избыточной мощности недостаточно — рекомендуется 0 Вт для однофазной зарядки, от 500 Вт до 2000 Вт для трехфазной зарядки).
- шаг увеличения силы тока (рекомендуемое значение 500 мА)
- Значение потребления электроэнергии из сети, которое может временно использоваться для поддержания сеанса зарядки (это означает, что зарядка прекратится позже, даже если достаточный избыток электроэнергии больше не будет доступен — к этому значению будет добавлено начальное потребление электроэнергии из сети — рекомендуемое значение: 500 Вт).
- Минимальная продолжительность сеанса зарядки (даже если избытка заряда уже недостаточно, сеанс зарядки должен длиться не менее этого времени — рекомендуемые 300 секунд).
- Время, необходимое для продолжения сеанса зарядки каждый раз, когда избытка энергии становится недостаточно (чтобы компенсировать время зарядки в пасмурные дни).
- Всегда заряжайте свой автомобиль сразу после подключения к зарядной станции и при наличии разрешения (чтобы предотвратить ошибку, из-за которой без немедленной зарядки дальнейшая зарядка будет невозможна).

### 1p/3p зарядка

Если у вас есть контактор для (раз)соединения фаз 2 и 3 вашей зарядной станции, и этот переключатель может срабатывать в зависимости от состояния, то этот адаптер может начать зарядку от одной фазы и переключиться на зарядку от трех фаз, если вашего избытка электроэнергии достаточно. В этом случае, пожалуйста, укажите состояние вашего контактора и то, является ли он нормально разомкнутым (NO) или нормально замкнутым (NC). Также есть возможность установить зарядку постоянно на 1 фазу или на 3 фазы.

### хранение батарей

Если у вас есть система хранения энергии на основе аккумулятора, пожалуйста, заполните здесь соответствующие поля. Указав режимы избыточной и сетевой нагрузки вашей системы хранения энергии, этот адаптер сможет контролировать, следует ли использовать систему для зарядки вашего автомобиля, в зависимости от стратегии, заданной в параметрах.

### немецкое §14a Ограничение мощности EnWG

В соответствии с немецким стандартом §14a EnWG существует возможность ограничить зарядную станцию максимальным фиксированным током в 6 А или динамически — потреблением из сети в 3 раза больше 6 А (4140 Вт).

Кроме того, есть возможность активировать режим failsafe для wallbox. Если эта опция активирована, адаптер настраивает wallbox так, чтобы он прекращал зарядку (0 мА), если в течение 60 секунд не получает команду, и сохраняет эту настройку постоянно в wallbox (она сохраняется после перезапуска или отключения питания). Чтобы wallbox не переходил в режим failsafe, адаптер каждые 30 секунд отправляет состояние включения wallbox в качестве heartbeat. Если wallbox перешел в режим failsafe (например, из-за потери соединения), адаптер снова включает его, как только соединение восстанавливается, если только он не отключен входом X1. Деактивация этой опции отключает режим failsafe в wallbox.

### ограничение мощности

Вы также можете ограничить максимальную мощность вашего настенного блока питания, чтобы ограничить основную мощность. Например, при работе ночных накопительных обогревателей вам может потребоваться соблюдать ограничение максимальной мощности. Если вы введете значение, ваш настенный блок питания будет постоянно ограничиваться, чтобы не превышать установленный вами лимит мощности. Для ограничения можно указать до трех состояний счетчиков электроэнергии. Все значения будут суммироваться для расчета текущего потребления. Дополнительный флажок используется для указания того, учитывается ли мощность настенного блока питания (в этом случае мощность настенного блока питания будет вычитаться из значений состояний).

Другой вариант позволяет ограничивать не мощность, а силу тока. При использовании этого варианта сила тока зарядной станции будет снижена, чтобы не превышать максимальный ток каждой фазы. Поэтому вам необходимо указать значения силы тока каждой фазы вашего энергосчетчика. Убедитесь, что фазы зарядной станции и энергосчетчика имеют одинаковую нумерацию.

### динамические параметры

Кроме того, существуют некоторые состояния, позволяющие автоматически, в режиме реального времени, влиять на поведение фотоэлектрических элементов (например, с помощью собственного скрипта, обновляющего эти значения в соответствии с вашими потребностями).

- kecontact.n.automatic.photovoltaics - активирует автоматическую фотоэлектрическую систему (true) или будет заряжать автомобиль с максимальной мощностью, если установлено значение false.
- kecontact.n.automatic.calcPhases — определяет текущее количество фаз, используемых для расчета зарядки. Это необходимо для версии Keba Deutschland и может использоваться для начальной сессии зарядки на всех зарядных станциях.
- kecontact.n.automatic.1p3pSwitch — определяет, должна ли зарядка, независимо от наличия избытка заряда, всегда производиться с 1p или всегда с 3p.
- kecontact.n.automatic.addPower — определяет допустимое количество ватт потребления электроэнергии из сети для зарядки вашего автомобиля (аналогично параметрам в настройках).
- kecontact.n.automatic.pauseWallbox - немедленно останавливает каждую сессию зарядки, если установлено значение true.
- kecontact.n.automatic.limitCurrent - ограничивает ток зарядки до заданного значения в миллиамперах (0 = без ограничений)
- kecontact.n.automatic.batteryStorageStrategy - стратегия, определяющая, следует ли и как использовать вашу систему хранения энергии для зарядки вашего автомобиля.
- kecontact.n.automatic.batterySoCForCharging - ограничивает использование емкости аккумулятора автомобиля, указывая уровень заряда батареи, ниже которого зарядка запрещена.
- kecontact.n.automatic.stateVehicleSoC - название состояния для получения текущего уровня заряда батареи автомобиля (необходимо для targetsoc и maxSoc)
- kecontact.n.automatic.targetSoC - отключить автоматическую зарядку фотоэлектрических панелей (зарядка с максимальной мощностью), пока автомобиль не достигнет этого уровня заряда.
- kecontact.n.automatic.resetTargetSoC - установить значение true, если целевой уровень заряда батареи должен быть очищен после достижения цели.
- kecontact.n.automatic.maxSoC — максимальный уровень заряда батареи (SoC); зарядка автомобиля не будет производиться, если этот уровень достигнут.

Пример: Чтобы заряжать автомобиль постоянным током 6 А независимо от наличия избытка тока, установите параметр photovoltaics в значение false и limitCurrent в значение 6000.

Описание принципа работы адаптера на немецком языке можно найти [здесь.](/#/docs/adapterref/iobroker.kecontact/kecontact.md)

## Юридические

Данный проект не имеет прямой или косвенной связи с компанией KEBA AG.

KeConnect — зарегистрированный товарный знак компании KEBA AG.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**
* (FernetMenta) new option to activate the failsafe mode of the wallbox for §14a EnWG
* (Sneak-L8) fix host name issue [[#642](https://github.com/iobroker-community-adapters/ioBroker.kecontact/issues/642)]
* (Sneak-L8) use build-in ioBroker messageBox to communicate between adapter instances instead of state internal.message (state can be deleted after update)
* (GermanBluefox) respect automatic.1p3pCharging also when photovoltaics automatic is inactive (#643)

### 3.9.0 (2026-11-03)
* (copilot) Adapter requires node.js >= 22.19.0 now
* (FernetMenta) skip the regulation loop when PV automatics is active but no vehicle is plugged, so the wallbox is no longer repeatedly stopped/disabled while nothing is connected
* (GermanBluefox) timestamp of phase switch is now also stored when switching via state, so minimum time between phase switches is respected [[#588](https://github.com/iobroker-community-adapters/ioBroker.kecontact/issues/588)]
* (Sneak-L8) fix 1p/3p switch can deadlock in state 5 [[#591](https://github.com/iobroker-community-adapters/ioBroker.kecontact/issues/591)]
* (FernetMenta) fix endless interrupted/charging loop when PV automatics is enabled during an active charging session without surplus [[#628](https://github.com/iobroker-community-adapters/ioBroker.kecontact/issues/591)]
* (Sneak-L8) push test script from 6.1.2 to 6.2.1, fix error [S0064]
* (Sneak-L8) add email address to license information, fix [S4050] and [S4051]

### 3.8.0 (2026-07-22)
* (Sneak-L8) possibility to regulate max grid power not only in settings but also dynamically by seperate state
* (Sneak-L8) fix missing Tests for addPower setting due to label change

### 3.7.0 (2026-07-14)
* (Sneak-L8) addPower can now also be used to preserve power for other consumers by specifying negative value
* (@mcm1957) Adapter requires node.js >= 22 now.
* (Sneak-L8) Minimum time between phase switching has also to be respected when using state for phase switch, thanks to SmartNightly
* (Sneak-L8) fix errors [E0036], [S0082] and [S5004] found by repository checker
* (Sneak-L8) fix errors [E6025], [W1130], [W1132], [W1134],  [W5060] and [W6023] found by repository checker
* (Sneak-L8) fix warning [W0034] found by repository checker

### 3.6.0 (2026-03-29)
* (Sneak-L8) information about new firmware also via admin notification (also works for x-series)
* (Sneak-L8) updated dependencies

### 3.5.0 (2026-03-02)
* (copilot) Adapter requires admin >= 7.7.22 now
* (Sneak-L8) checking of firmware version is back
* (Sneak-L8) updated dependencies

## License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2021-2025 UncleSamSwiss, Sneak-L8 (git@sengler.de)

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.