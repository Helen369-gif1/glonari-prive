# Дополнения к тексту сайта (на одобрение)

Источник: `public-knowledge.js` (база знаний, ID в скобках) и ваши материалы. Ничего не выдумано, всё сокращено. Если одобрите, VS Code добавит это в Glonari_Prive_Website_Copy_Final_EN.md (единый файл текста), а этот файл можно удалить.
Не берём: калькулятор, прогноз роста, Partner Network, Private Access, Global Connections, страницу GPA & NAV+ (объяснения идут экранами на Owners и в вопросах). Про стоимость проживания только пример 10% в год, про «остаётся ли владелец в доме» ничего, чего нет в базе.
Заголовки блоков ниже мои, их тоже нужно одобрить.

## HOME
**Screen 01 (замена, по правке критика):** заголовок «Exceptional Living. Intelligent Wealth.» Подзаголовок: «Live in an exceptional home without tying your wealth to it. Own a property? Exchange it for company shares (GPA). Looking for a residence? Live in one under a separate agreement.» Кнопки: «I Own a Property» / «I Want to Live in One».

**Screen 01b (новый, сразу после первого): How it works.** 1. You contribute your property. 2. You receive GPA shares. 3. You choose where to live, under a separate Home agreement.

**Screen (новый, после 02): Plain answers.** Ссылка «All questions».
- *One person or two?* Two relationships. You can take part in one or both, where approved. One does not automatically grant the rights of the other. (CORE-005)
- *Is GPA the same as owning the home?* No. GPA is corporate equity, not title to the home. (CORE-006, MEM-008)
- *What does living cost?* Example: on a $20M residence the reference Home fee is 10% a year, about $166,667 a month. The actual fee is set in your Home agreement. (MEM-006)
- *When can money from shares be received?* After a 12-month holding period, eligible shares may be sold in part to eligible buyers. A buyer and a price are not assured. (OWN-005, LIQ-001, LIQ-006)

## PROPERTY OWNERS (3 новых экрана)
**Which properties suit.** Glonari Properties looks for exceptional properties with substantial unencumbered equity, especially homes that may take a long time to sell. We review location, condition, title, independent valuation, operating costs and appeal to residents. There is no universal minimum value and no guarantee of acceptance. Debt-free properties are preferred; a property with a mortgage is not automatically eligible. (OWN-001, 002)

**How your contribution is valued.** The agreed value comes from evaluation, supported valuation, diligence and negotiation, not simply the listing price. Your GPA shares are the agreed value divided by the approved issue price. Example: a $20M debt-free property at $100 per share is 200,000 shares. (OWN-003) *Визуал: $20M ÷ $100 = 200,000.*

**After you receive GPA.** The standard holding period is 12 months. Afterwards, shares may be sold in part to eligible buyers, if a buyer exists and transfer is permitted. Example at an assumed $150 per share: 20,000 shares sold give $3M before costs, and 180,000 shares remain. Buyers and prices are not assured. (OWN-005, LIQ-001)

## MEMBERS (4 новых экрана)
**A $20M residence, by the numbers (пример).** GPA position about $8M (planning range 35–50% of residence value; 40% in this example) · Home fee 10% a year, about $166,667 a month · conventional ownership costs about 3% a year, about $50,000 a month. Under it: «A lower initial capital commitment does not mean lower ongoing fees. Illustration only, not an offer.» (MEM-001, 006, FIN-003)

**What the fee covers.** The fee is intended to cover agreed property expenses and management services. Taxes, insurance, maintenance, staff, utilities, repairs and improvements are each set in your service schedule as included, coordinated at extra cost, or your responsibility. Do not assume every expense is included. (MEM-007)

**Who owns what.** *Glonari Properties:* holds title to the residence. *You:* receive contractual occupancy and included services, not a deed. *Separately:* your GPA is a corporate investment. (MEM-008)

**If you move or leave.** A member may explore other qualifying homes, subject to availability, new Home terms and qualification. Ending a Home agreement does not automatically redeem GPA or guarantee resale. (ADM-004, 005)

## THE COLLECTION (1 экран)
**How residences are evaluated.** We look for location, quality, appeal to members and service feasibility, and assess covered costs, vacancy, maintenance, reserves and financing. A property may be declined or need different qualification and fees. (MEM-005)

## GIA & ESTATE MANAGEMENT (2 экрана)
**Who does what.** Gia coordinates requests, staff schedules, maintenance records, vendor tasks and expenses. The human team handles physical services, judgment and escalations. (EST-001, 002)
**Need help?** Use your service channel or Gia. For immediate danger, contact local emergency services directly. Gia does not approve spending beyond delegated authority. (EST-003, 004)

## НОВАЯ СТРАНИЦА: QUESTIONS (docs/faq.html)
Экраны: 01 заголовок и крупная строка поиска; 02 закреплённый индекс по темам слева, вопросы с раскрытием справа, сверху 8 частых; 03 приглашение «Ask Gia or request a consultation». Ссылка в подвале и со страниц, в меню нет.
Берём 46 вопросов из 52 (ID из базы). Темы: Core (CORE-001..006), Owners (OWN-001..006, OWN-WEB-001), Members (MEM-001..008), GPA & NAV+ (FIN-001, 003, 004, 005, 007, 008, 014), Liquidity (LIQ-001..006), Estate Management (EST-001..004), Administration (ADM-001..005, 007, 008, 009).
Частые 8: CORE-001, CORE-006, MEM-006, MEM-007, OWN-005, LIQ-001, LIQ-006, ADM-007.
Исключены: GC-001..003 (Global Connections), ADM-006 (Partner), FIN-006 и FIN-009 (внутренняя методика). В FIN-001 убрать ссылку на «меморандум от 8 ноября 2026», в CORE-003 убрать про Global Connections и Partners.
Ответы дословно из базы (файл `public-knowledge.js` положите в `assets-src/`). Пометка status («Proposed», «Framework») на сайт не выводится. OWN-WEB-001 помечен в базе «approval required», показывать только после одобрения.
Нужна юридическая проверка перед публикацией: все цифры, LIQ-004 (кредит под GPA) и весь блок про ликвидность.

## Private Access и виджет Gia (2026-12-10)
Источник: Website Package v1.0, prototype/app.js / index.html (prototype/gia-widget/source/). Тексты дословно.
- Шапка: «Private Access», «Meet Gia».
- access.html: «Private access» / «Your Privé experience.» / «A separate, authorized environment for participants and selected professionals.» / «PRIVATE ACCESS · PREVIEW» / «Access is reserved for verified participants.» / «Founding invitations, partner resources, member workspaces and individual documents will be available only after secure authentication and permission checks. This prototype does not authenticate or accept credentials.» / «Request assistance» / «Talk with Gia». Закрывающий блок: «A private invitation» / «Your next chapter begins with a conversation.» / «Explore your property, your residence and your financial objectives in a confidential discussion.» / «Request a private consultation» / «Talk with Gia».
- Панель Gia: «Gia™», «YOUR PRIVÉ GUIDE», «YOUR PRIVÉ GUIDE · PREVIEW», «Explain Privé», «Financial experience», «Explore residences», «Ask about this page…», «Text demo · Live voice/video and personal records require integration.», приветствие, ответы и «Open <title> ↗» — как в source/app.js (answer, openGia, appendMsg).

- Fallback-ответ Gia (предложено Claude, одобрено Helen, 2026-12-11), вместо «I can help with general program questions…»: «Could you tell me a little more about what you’re looking for? I can help with property owners, members, the Home fee, GPA or Estate Management, or you can browse the Experience Guide.» Ссылка под ним: Experience Guide (faq.html).

## Подвал: приглашение (2026-12-10)
Источник: Website Package v1.0, cta() / footer (prototype/gia-widget/source/app.js, index.html). Тексты дословно.
- Блок .foot-cta на всех страницах, кроме index.html (там последняя секция уже «Your next chapter begins with a conversation.»): «A private invitation» / «Your next chapter» + «begins with a conversation.» / «Explore your property, your residence and your financial objectives in a confidential discussion.» / «Request a private consultation ↗» / «Talk with Gia».
- consultation.html: заголовок «Prefer a conversation» + «with Gia?».
- Строка «Exceptional Living. Intelligent Wealth.» + справа «Request a private consultation ↗».
