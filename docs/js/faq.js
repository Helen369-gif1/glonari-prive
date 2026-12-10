// Questions. Accordion, search and topic index work without GSAP; GSAP only plays the headings and photo.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

// accordion: one button per question, the answer grows open
const toggle = (b, open = b.getAttribute('aria-expanded') !== 'true') => { b.setAttribute('aria-expanded', open); b.closest('[data-q]').classList.toggle('open', open); };
$$('.fq-q').forEach(b => b.addEventListener('click', () => toggle(b)));

// #q-... in the address (or from Gia on this page): open that question, scroll to it, mark it for 2 s
{
  let t;
  const goQ = () => {
    const b = /^#q-/.test(location.hash) && document.getElementById(location.hash.slice(1));
    const it = b && b.closest('[data-q]');
    if (!it) return;
    it.hidden = false;
    toggle(b, true);
    it.classList.add('fq-hit');
    clearTimeout(t);
    t = setTimeout(() => it.classList.remove('fq-hit'), 2000);
    const go = () => scrollTo({ top: Math.max(0, it.getBoundingClientRect().top + scrollY - innerHeight * .3), behavior: RM ? 'auto' : 'smooth' });
    if (document.readyState === 'complete') setTimeout(go, 250); else addEventListener('load', () => setTimeout(go, 400), { once: true });
  };
  goQ();
  addEventListener('hashchange', goQ);
}

// search: questions and answers, words highlighted, empty topics hidden
{
  const inp = $('#fq-in'), clr = $('#fq-clr'), cnt = $('#fq-cnt'), none = $('#fq-none');
  const items = $$('.fq-list [data-q]'), topics = $$('.fq-topic');
  const total = items.length;
  items.forEach(it => { it._q = $('.fq-qt', it); it._a = $('.fq-a p', it); it._qt = it._q.textContent; it._at = it._a.textContent; });
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const safe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mark = (t, re) => re ? safe(t).replace(re, m => `<mark>${m}</mark>`) : safe(t);
  let tm;
  const run = () => {
    const v = inp.value.trim();
    clr.hidden = !v;
    const words = v.toLowerCase().split(/\s+/).filter(w => w.length > 1);
    const re = words.length ? new RegExp(words.map(esc).join('|'), 'gi') : null;
    let n = 0;
    items.forEach(it => {
      const hay = (it._qt + ' ' + it._at).toLowerCase();
      const hit = !words.length || words.every(w => hay.includes(w));
      it.hidden = !hit;
      it._q.innerHTML = mark(it._qt, hit ? re : null);
      it._a.innerHTML = mark(it._at, hit ? re : null);
      toggle($('.fq-q', it), !!words.length && hit);
      if (hit) n++;
    });
    topics.forEach(t => {
      const any = $$('[data-q]', t).some(i => !i.hidden);
      t.hidden = !any;
      $(`.fq-idx a[data-t="${t.id.slice(2)}"]`).classList.toggle('off', !any);
    });
    none.hidden = n > 0;
    cnt.textContent = words.length ? `${n} of ${total} questions` : `${total} questions · 7 topics`;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(run, 120); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); run(); $('#s3').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); } });
  clr.addEventListener('click', () => { inp.value = ''; run(); inp.focus(); });
}

// topic index: the topic under the upper third of the screen is marked
{
  const links = $$('.fq-idx a'), topics = $$('.fq-topic');
  let raf = 0;
  const upd = () => {
    const m = innerHeight * .35;
    let cur = null;
    topics.forEach(t => { if (!t.hidden && t.getBoundingClientRect().top <= m) cur = t.id.slice(2); });
    links.forEach(a => a.classList.toggle('on', a.dataset.t === cur));
  };
  addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(upd); }, { passive: true });
  upd();
}

if (window.gsap && window.ScrollTrigger && !RM) {
  gsap.registerPlugin(ScrollTrigger);
  const split = h => {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    return $$('.ln', h).map(ln => {
      const t = ln.textContent;
      ln.textContent = '';
      ln.setAttribute('aria-hidden', 'true');
      t.split(' ').forEach((wd, i, a) => {
        const w = document.createElement('span');
        w.className = 'chw';
        [...wd].forEach(ch => { const c = document.createElement('span'); c.className = 'chc'; c.textContent = ch; w.appendChild(c); });
        ln.appendChild(w);
        if (i < a.length - 1) ln.appendChild(document.createTextNode(' '));
      });
      return $$('.chc', ln);
    });
  };
  const lines = {};
  $$('[data-split]').forEach(h => { lines[h.id] = split(h); gsap.set(lines[h.id].flat(), { yPercent: 115 }); });
  const rise = (id, trig, start = 'top 85%') => lines[id].forEach((cs, i) =>
    gsap.to(cs, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, delay: i * .12, scrollTrigger: { trigger: trig, start, toggleActions: 'play none none reverse' } }));

  // 01 hero: photo opens from below, headline by letters, search line draws in
  {
    gsap.set('#hph', { clipPath: 'inset(100% 0 0 0)' });
    gsap.set('#hph img', { scale: 1.2 });
    gsap.set('.fq-hero .k,.fq-search', { autoAlpha: 0, y: 22 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.fq-hero .k', { autoAlpha: 1, y: 0, duration: .7 }, 0)
      .to('#hph', { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power2.inOut' }, .2)
      .to('#hph img', { scale: 1, duration: 2.2 }, .2);
    lines['h-hero'].forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .03 }, .45 + i * .18));
    tl.to('.fq-search', { autoAlpha: 1, y: 0, duration: .8 }, '-=.3');
    gsap.fromTo('#hph img', { yPercent: 0 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.fq-hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // 02 most asked: heading by letters, rows rise in turn
  rise('h-top', '#h-top');
  gsap.from('.fq-ti', { opacity: 0, y: 30, duration: .8, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: '.fq-tl', start: 'top 85%', toggleActions: 'play none none reverse' } });

  // 03 topic headers: numeral and rule come in
  $$('.fq-th').forEach(h => gsap.from([$('.fq-tn', h), $('h2', h)], { opacity: 0, y: 24, duration: .8, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: h, start: 'top 90%', toggleActions: 'play none none reverse' } }));

  rise('h-end', '#h-end');
  gsap.from('.fq-end .r', { opacity: 0, y: 28, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.fq-end .r', start: 'top 92%', toggleActions: 'play none none reverse' } });
  addEventListener('load', () => ScrollTrigger.refresh());

  // smooth inertial scroll, driven by the GSAP ticker
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
