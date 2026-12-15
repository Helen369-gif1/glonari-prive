# Glonari Privé — Project Status
Last updated: 2026-12-15

## 2026-12-15
- Home: первый экран — GPA расшифрована в обеих подписях кнопок; новая секция «Glonari Properties» (GPA → Property Owners / Privé Members) перед «What is Glonari Privé». Новые тексты ждут согласования клиента. Копии: masters/retired/index.before-gpa-map.html, home-new.before-gpa-map.css.
- Members перенесена с утверждённого прототипа `prototype/members/src/` (docs/members.html, css/members.css?v=2, js/members.js?v=2). 11 экранов, новый порядок: Hero, How It Works (закреплённая сцена, под ней только «You may also explore…»), Your Estate Manager, Beyond Traditional Renting, Capital Flexibility (метка без номера), пауза-видео, цифры, что входит в плату, локации, Who owns what, If you move or leave, Private Invitation. Переопределения из конца CSS слиты, лишнее убрано. Тексты внесены в Copy Final, SITE-STRUCTURE обновлён. Копии старых файлов: masters/retired/*.before-members-proto.*. Временные фото: Your Estate Manager (gia-03-staff, нужен `members-manager.jpg`), финал (home-01-loop, нужен `video/members-invitation.mp4`). Ждёт проверки.
- Gia & Estate Management перенесена с утверждённого прототипа `prototype/gia/src/` (docs/gia.html, css/gia.css?v=20261215, js/gia.js). 8 экранов: Hero, пауза-видео, шесть услуг горизонтальным ходом, арка «A Home Ready for Your Return», «Looked After…» и «A Home That Understands You» (полосы), «Human Expertise. Intelligent Coordination.», «A conversation, not a search box.», финал на видео. «Need help?» убран (объединён с Human Expertise). Из gia.css убраны перекрытые правила (старые `.inv`, дубли `.is-pan`, `.diag-ph`, `.ret`), computed-style и размеры до/после совпадают на 1440/768/375. Шапка/подвал/виджет не менялись. Временные фото остаются: арка Return (members-04b), полосы (home-gia-diagnostics/comfort), финальное видео (members-gap); ждём gia-return(.jpg/-mobile), gia-diagnostics, gia-comfort, video/gia-invitation.mp4. Тексты внесены в Copy, SITE-STRUCTURE обновлён. Копии в masters/retired/*before-gia-proto2*. Ждёт проверки.

## 2026-12-14
- Home перенесена с утверждённого прототипа `prototype/home/` (старый PDF для Home не действует): `docs/index.html`, `css/home-new.css`, `js/home.js`, `js/home-new.js`, шрифт cinzel-latin-700. Теперь 9 экранов: 01 Hero (+строка про Gia), 02 What is Glonari Privé (одно фото на экран, три подписи), 03 How it works (шаги владельца горизонтальным ходом + панель участника), 04 Gia (фото открываются полосами), 05 Quiet Constraint (окно фото), 06 One Life, 07 Collection, 08 Plain answers (по одному вопросу, пять вопросов), 09 Invitation. Удалены Two Opportunities, Philosophy и старые Gia/Plain. Из home.css и home-new.css убраны неиспользуемые правила (до/после сверено по computed-style на 1440/1024/768/375). Тексты внесены в Glonari_Prive_Website_Copy_Final_EN.md, SITE-STRUCTURE обновлён. Исправлено против нормы: двойной отступ перед «A Home That Understands You» (было 2 × --section-y), лишние 14vh под «Plain answers» на узких экранах. Фото home-what, home-step-agreement, home-step-shares, home-gia-arrival, home-gia-diagnostics, home-gia-comfort, home-one-address подставлены (webp+jpg, 2 размера, 59–348 КБ); шаг 1 остался временным home-01b-contribute, мобильных версий нет. Копии в masters/retired/*before-home-new*. Ждёт проверки.

## 2026-12-10
- Gia-виджет и Private Access: шапка на всех страницах без кнопки Private Consultation (вместо неё .navright: «Private Access» → access.html и «Meet Gia»; в мобильном меню «Private Access» последним). Новая плавающая Gia (пилюля 64px, панель 365px) вместо макета: docs/js/gia-widget.js (логика из source/app.js, маршруты наши), docs/js/data/public-knowledge.js (1:1), стили в css/main.css. Gia показывает страницу: на show/open/go to/take me/explore сама переходит, разговор и «панель открыта» хранятся в sessionStorage, на новой странице плавный скролл к секции (reduced motion: прыжок). Ответы из базы ведут на faq.html#q-xxx-nnn; faq.js открывает вопрос и подсвечивает на 2 с. Новая служебная страница docs/access.html (+css/access.css). Аватар gia-avatar-128/256 webp (3,4 / 8,4 КБ), 256 jpg (13,3 КБ). Подвал: нижний отступ 104px, чтобы пилюля не закрывала текст. Копии в masters/retired/*before-gia-widget*. Ждёт проверки.
- Gia-окно: причина кривого вида — класс `.gia` у сообщений совпал с секцией `.gia` на index (obsidian, padding 230/270). Все классы виджета переименованы в gw-*, стили вынесены в css/gia-widget.css (всё внутри #gia-panel / #gia-launch), кнопки в один ряд.
- FAQ (Questions): docs/faq.html, css/faq.css, js/faq.js перенесены 1:1 из prototype/faq/ (4 экрана, 45 вопросов, поиск, аккордеон, индекс тем); GSAP+Lenis с CDN. Фото hero faq-hero (560/900, webp 84/160 КБ, jpg 100/178 КБ) из assets-src/photos/faq-hero.png вместо members-02b. Ссылка «Questions» добавлена в подвал (partials/footer.html, синхронизировано на 7 страниц), в меню нет. Проверено 1440/1080/700/375: отступы, поиск «home fee» → 5 of 45, reduced motion, консоль чистая. FAQ-TASK.md в репозитории не найден. Ждёт проверки.
- Gia: добавлены экраны 03w «Who does what» (section.who#s3w, тёмный) и 03h «Need help?» (section.hlp#s3h) между .exp и .inv по prototype/gia/. Фото gia-who-gia и gia-who-team (560/900, webp+jpg, 46–198 КБ) из assets-src/photos. Отступы сверху и снизу = --section-y на 1440/1024/768/375 (проверено при reduced motion). Копии в masters/retired/gia.before-who-help.*. Ждёт проверки.
- Collection: добавлен экран 03b «How residences are evaluated» (section.eval#s3b между .pick и .inv) по prototype/collection/index.html: заголовок по буквам, арка с фото collection-eval (560/900, webp+jpg, 77–180 КБ) на всю высоту экрана, два пункта 01/02 и оговорка с розовой чертой. Отступы: padding-top --section-y, низ 0; .inv сохранил margin-top. Копии в masters/retired/collection.before-eval.*. Ждёт проверки.

## 2026-12-09
- Home обновлена по новому прототипу: hero (подзаголовок, две колонки «фраза + кнопка» → owners/members), новый 01b «How it works» (заходит на hero на 14vh, дымка на hero), 02 без перекрытия (верх 0.6 --section-y), новый 02b «Plain answers» перед «Quiet Constraint». Тексты перенесены в Glonari_Prive_Website_Copy_Final_EN.md, SITE-STRUCTURE и OPEN-QUESTIONS обновлены. Копии в masters/retired/*before-howitworks*. Ждёт проверки.
- Consultation построена (docs/consultation.html, css/consultation.css, js/consultation.js) по prototype/consultation/index.html: 01 тёмный кадр с фото consultation-01, 02 форма-макет (радио-варианты крупным шрифтом, поля одной линией), поддержка ?interest=. Копия заглушки в masters/retired/consultation.before-consultation-page.html. SITE-STRUCTURE обновлён. Ждёт проверки.
- Gia & Estate Management построена (docs/gia.html, css/gia.css, js/gia.js) по prototype/gia/index.html: 01 тёмный с высоким фото, 02 строка ввода с печатью фраз, пауза-видео, 03 sticky-фото с номерами и 6 услугами, 04 приглашение. Фото gia-01 и gia-03-* из assets-src, видео gia-02-pause. SITE-STRUCTURE и MATERIALS обновлены. Копия заглушки в masters/retired/gia.before-gia-page.html. Ждёт проверки.

## 2026-12-08
- Collection доработана: в hero подключено видео collection-01 (2,7 МБ, постер при reduced motion и saveData); заголовок панели 02 уменьшен до 5.4vw, не вылезает за край; нижний отступ сноски = --section-y. Копии в masters/retired/collection.before-video.*. Ждёт проверки.
- Collection построена (docs/collection.html, css/collection.css, js/collection.js): 4 экрана, закреплённый горизонтальный ход на 02. Фото residence-* ваши, остальные временные. Копия заглушки в masters/retired/collection.before-collection-page.html. SITE-STRUCTURE и MATERIALS обновлены. Ждёт проверки.
- Members построена (docs/members.html, css/members.css, js/members.js): 5 экранов, лента, видео в hero, закреплённая сцена 04, угловая карточка. Фото: 3 ваших + временные. Копия старой страницы в masters/retired/members.before-members-page.html. SITE-STRUCTURE и MATERIALS обновлены. Ждёт проверки.

## 2026-12-07
- Owners построена (docs/owners.html, css/owners.css, js/owners.js): 5 экранов, пауза-фото с облаками, пин на 03. Фото owners-01…05 из assets-src, WebP+JPG. Копия старой страницы в masters/retired/owners.before-owners-page.html. Ждёт проверки.
- Home 06–08 и подвал построены (06 закреплённая сцена с дымкой и окном, 07 в одной тёмной полосе с 06, 08 заходит на 07 прямым краем; подвал переделан в partials и синхронизирован на все 6 страниц). Все 8 экранов Home готовы, общий проход на 1440/1024/768/375 сделан (отступы, консоль, горизонтальная прокрутка, reduced motion, вес). Копии в masters/retired/*before-0608*. Ждёт проверки.
- Home 04–05 построены: 04 закреплённая сцена со створками (≥901px, ≥640px высоты; иначе плакат и фото столбцом) + светлый разворот; 05 «One Life. Many Homes.» с новыми фото home-05-* (webp/jpg 560 и 900 px). Старые экраны 06–08 пока прежние, перестраиваются в части 06–08. Копии в masters/retired/*before-0405*. Ждёт проверки.

## 2026-12-06
- Home 02–03 построены (docs/index.html, home.css, home.js): закреплённая сцена 02 (≥901px, ≥640px высоты; иначе столбцом), 03 «The Quiet Constraint». Старые экраны 04–06 пока прежние, перестраиваются в частях 04–05 и 06–08. Копии в masters/retired/*before-0203*. Ждёт проверки.
- Текст Home обновлён до 8 экранов; новые экраны 03 «The Quiet Constraint» и 05 «One Life. Many Homes.».
- Этап 3: каркас в docs/ (6 страниц, шапка, подвал, стили, временный логотип, макет Gia). Home 01 с видео. Внутренние страницы — только заголовок.
- Следующий шаг: план Home 02–06.
- Home 01: бесшовный луп из видео (вперёд и назад, 23 с) в assets-src/video, мобильное фото в assets-src/photos. Ждёт одобрения. Желательно видео крупнее 1344×768.

## 2026-12-05 (23:31)
- Роли цветов подтверждены. Составлен список материалов (MATERIALS.md), ждёт утверждения.

## 2026-12-05 (23:28)
- Выбран шрифт B. Брендовые цвета внесены в DESIGN-SYSTEM §4.0. Логотип позже.

## 2026-12-05 (вечер)
- Разобраны видео Glonari Homes и ERA. Цвета: как в Glonari Homes.
- Добавлены prototype/, reference/ (не публикуется), assets-src/.
- Следующий шаг: список фото и видео по экранам.

## 2026-12-05
- Текст: финальная сокращённая версия, 6 страниц, 25 экранов.
- Сделаны прототип структуры и документы. Код сайта не начат.
- Первый экран и место глобуса не утверждены.
- Следующий шаг: согласование структуры, затем этап 1 (PLAN.md).
