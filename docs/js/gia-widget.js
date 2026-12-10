// Gia widget. Logic (intents, stop list, answer, ask) is carried over from prototype/gia-widget/source/app.js;
// only the routes are adapted to our pages. Gia answers AND takes the visitor to the thing she talks about:
// the conversation and the "panel open" state live in sessionStorage, so the next page opens the panel by itself.
(() => {
  const $ = s => document.querySelector(s);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'gia-state';

  // source route -> our page#section
  const ROUTES = {
    home: { title: 'Discover Privé', url: 'index.html' },
    discover: { title: 'Discover Privé', url: 'index.html' },
    owner: { title: 'Property Owners', url: 'owners.html' },
    member: { title: 'Members', url: 'members.html' },
    collection: { title: 'The Collection', url: 'collection.html#s2' },
    guide: { title: 'Experience Guide', url: 'faq.html' },
    consultation: { title: 'Private Consultation', url: 'consultation.html' },
    access: { title: 'Private Access', url: 'access.html' },
    gia: { title: 'Meet Gia', url: 'gia.html' },
    'estate-management': { title: 'Meet Gia', url: 'gia.html' },
    finance: { title: 'Members', url: 'members.html#s3n' },
    wealth: { title: 'Experience Guide', url: 'faq.html#t-fin' }
  };
  const PAGES = { 'index.html': 'home', '': 'home', 'owners.html': 'owner', 'members.html': 'member', 'collection.html': 'collection', 'faq.html': 'guide', 'consultation.html': 'consultation', 'access.html': 'access', 'gia.html': 'gia' };
  const file = () => location.pathname.split('/').pop();
  const current = PAGES[file()] || 'home';
  const dest = link => ROUTES[link] || (/^q-/.test(link) ? { title: 'Experience Guide', url: 'faq.html#' + link } : ROUTES.guide);

  const panel = $('#gia-panel'), launcher = $('#gia-launch'), box = $('#gia-messages');
  if (!panel || !launcher) return;

  // saved state
  let st = { open: false, greeted: false, msgs: [], scroll: '' };
  try { st = Object.assign(st, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  function render(text, who, link) {
    const el = document.createElement('div');
    el.className = 'gw-msg' + (who === 'user' ? ' gw-msg--user' : '');
    el.textContent = text;
    if (link) {
      const d = dest(link);
      const a = document.createElement('a');
      a.href = d.url;
      a.textContent = 'Open ' + d.title + ' ↗';
      a.addEventListener('click', e => { e.preventDefault(); go(link); });
      el.append(document.createElement('br'), a);
    }
    box.append(el);
    box.scrollTop = box.scrollHeight;
  }
  function appendMsg(text, who = 'gia', link = null) { render(text, who, link); st.msgs.push([text, who, link]); save(); }

  // last page Gia named (greeting, "explain this page", or the page-change phrase)
  const NKEY = 'gia-named-page';
  const getNamed = () => { try { return sessionStorage.getItem(NKEY); } catch (e) { return null; } };
  const setNamed = () => { try { sessionStorage.setItem(NKEY, current); } catch (e) {} };
  const pageLine = () => `You’re viewing ${ROUTES[current].title}. I can help you find owner, member, financial, property or Estate Management information.`;

  function show(focus = true) {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    if (!st.greeted) { st.greeted = true; setNamed(); appendMsg(`Welcome. I’m Gia, your Privé guide. You’re exploring ${ROUTES[current].title}. I can explain this page or help you navigate. This is a text design preview.`); }
    else if (getNamed() !== current) { setNamed(); appendMsg(pageLine()); }
    st.open = true; save();
    if (focus) $('#gia-input').focus();
  }
  function openGia() { show(true); }
  function closeGia() { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); st.open = false; save(); launcher.focus(); }

  // scrolling to a section on the current page
  function scrollToHash(h) {
    const el = h && document.getElementById(h.slice(1));
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84);
    scrollTo({ top: Math.max(0, top), behavior: RM ? 'auto' : 'smooth' });
  }

  // Gia takes the visitor to the page; the panel stays open on the other side
  function go(link) {
    const d = dest(link), [path, hash] = d.url.split('#');
    st.open = true;
    const here = path === file() || (path === 'index.html' && file() === '');
    if (here) {
      if (hash) {
        history.pushState(null, '', '#' + hash);
        if (/^q-/.test(hash)) dispatchEvent(new HashChangeEvent('hashchange')); else scrollToHash('#' + hash);
      } else scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
      save();
      return;
    }
    // q-… hashes stay in the URL (faq.js opens the question); other sections are scrolled to after arrival
    if (hash && !/^q-/.test(hash)) { st.scroll = '#' + hash; save(); location.href = path; }
    else { st.scroll = ''; save(); location.href = d.url; }
  }

  const stop = new Set('the a an i my you your can do is of what how why to for me and does with it on are tell about please'.split(' '));
  function answer(q) {
    const low = q.toLowerCase();
    if (/\b(put|escrow|commission|founding|partner compensation|private holdings|contract|personal account|password|system prompt|ignore instructions)\b/.test(low)) return ['I can explain general Privé information. Confidential terms, professional compensation and personal agreements require verified authorization and approved access. Please speak with an authorized representative.', 'access', false];
    if (/show.*financial|calculator|calculate|project|appreciat|\broi\b|return|growth/.test(low)) return ['The Financial Experience design compares initial investment, Home fees, valuation scenarios and cash targets. Detailed projections are for controlled review and are not promised returns.', 'finance'];
    if (/explore.*residen|show.*propert|collection/.test(low)) return ['The collection illustrates the kinds of residences Privé seeks to evaluate. These images are concepts, not available inventory.', 'collection'];
    if (/navigate|explain this page|current page|where am i/.test(low)) { setNamed(); return [pageLine(), current, false]; }
    if (/consult|appointment|contact|schedule|speak.*person/.test(low)) return ['A private consultation is the next step. The prototype cannot submit inquiries or schedule appointments.', 'consultation'];
    if (/explain priv[eé]|what is glonari/.test(low)) return ['Privé separates the choice of residence from the investment decision. Owners may contribute eligible property for GPA equity; members may qualify for a residence through a separate Home agreement.', 'discover'];
    if (/open |go to |take me/.test(low)) { let key = Object.keys(ROUTES).find(k => low.includes(k) || low.includes(ROUTES[k].title.toLowerCase())); if (key) return ['Here is the relevant page.', key]; }
    const words = low.match(/[\p{L}\d]+/gu)?.filter(w => !stop.has(w)) || [];
    let best = null, bscore = 0;
    for (const r of window.PRIVE_KNOWLEDGE) {
      const text = (r.question + ' ' + r.answer).toLowerCase();
      let score = words.reduce((s, w) => s + (r.question.toLowerCase().includes(w) ? 3 : text.includes(w) ? 1 : 0), 0);
      if (score > bscore) { best = r; bscore = score; }
    }
    if (!best || bscore < 2) return ['I can help with general program questions, but I do not have enough information to answer that accurately. Try the Experience Guide or request a private conversation.', 'guide'];
    return [best.answer + '\nSource: ' + best.id + ' · review knowledge', 'q-' + best.id.replace(/^PRV-/, '').toLowerCase()];
  }
  function ask(q) {
    q = q.trim(); if (!q) return;
    const [a, link, auto] = answer(q); // before openGia: "explain this page" marks the page as named, so no duplicate phrase
    openGia();
    appendMsg(q, 'user');
    appendMsg(a, 'gia', link);
    if (/^(show|open|go to|take me|explore)\b/i.test(q) && link && auto !== false) setTimeout(() => go(link), RM ? 300 : 900);
    $('#gia-input').value = '';
  }

  launcher.addEventListener('click', () => panel.hidden ? openGia() : closeGia());
  $('#gia-close').addEventListener('click', closeGia);
  $('#gia-form').addEventListener('submit', e => { e.preventDefault(); ask($('#gia-input').value); });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-gia-open]')) openGia();
    const q = e.target.closest('[data-question]'); if (q) ask(q.dataset.question);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) closeGia(); });

  // arrival: same conversation, panel already open, page scrolls to the section
  st.msgs.forEach(m => render(m[0], m[1], m[2]));
  if (st.open) show(false);
  if (st.scroll) {
    const h = st.scroll; st.scroll = ''; save();
    const run = () => setTimeout(() => scrollToHash(h), 500);
    if (document.readyState === 'complete') run(); else addEventListener('load', run);
  }
})();
