// Members. Every finished layout lives in CSS; GSAP only plays towards it.
// No GSAP, reduced motion, narrow or short screens: the finished screens, no pin, no letter splitting.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// corner card hides over the dark invitation and the footer
{
  const tag = $('#tag');
  const dark = [$('#s5'), $('.foot')];
  const upd = () => tag.classList.toggle('off', dark.some(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight - 40 && r.bottom > 0; }));
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
}

// hero video: reduced motion or data saver, only the poster is shown
{
  const v = $('#hvid');
  const saver = navigator.connection && navigator.connection.saveData;
  if (v && (saver || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    v.pause();
    v.removeAttribute('autoplay');
    v.removeAttribute('src');
    $$('source', v).forEach(s => s.remove());
    v.preload = 'none';
    v.load();
  }
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const NO_MOTION = '(prefers-reduced-motion: no-preference)';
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
  const scrub = (target, from, to, trigger, start = 'top bottom', end = 'bottom top') =>
    gsap.fromTo(target, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true } });
  const reveal = (target, from, trigger, start, extra = {}) =>
    gsap.fromTo(target, from, { opacity: 1, y: 0, x: 0, duration: .9, ease: 'power3.out', ...extra, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } });

  const mm = gsap.matchMedia();
  mm.add(NO_MOTION, () => {
    const lines = {};
    $$('[data-split]').forEach(h => { lines[h.id] = split(h); gsap.set(lines[h.id].flat(), { yPercent: 115 }); });
    const rise = (id, trigger, start = 'top 82%') => lines[id].forEach((cs, i) =>
      gsap.to(cs, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, delay: i * .12, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } }));

    // 01 hero: both copies of the headline (ink and white) play in sync
    gsap.set('#hph', { clipPath: 'inset(0 0 0 100%)' });
    gsap.set('#hph .m', { scale: 1.2 });
    gsap.set(['#hs', '#hb'], { autoAlpha: 0, y: 24 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#hph', { clipPath: 'inset(0 0 0 0%)', duration: 1.4, ease: 'power2.inOut' }, 0)
      .to('#hph .m', { scale: 1, duration: 2, ease: 'power2.out' }, 0);
    ['h-hero', 'h-hero2'].forEach(id => lines[id].forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .035 }, .35 + i * .16)));
    tl.to(['#hs', '#hb'], { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, '-=.5');
    scrub('#hph .m', { yPercent: 0 }, { yPercent: 6 }, '.hero', 'top top', 'bottom top');

    // 02 beyond
    rise('h-beyond', '#h-beyond');
    scrub('.beyond .big img', { yPercent: -8 }, { yPercent: 8 }, '.big');
    reveal('#card', { y: 70, opacity: 0 }, '.big', 'top 55%', { duration: 1 });
    reveal('#say', { x: -30, opacity: 0 }, '#say', 'top 88%', { duration: 1 });

    // 03 split screen
    rise('h-cap', '#h-cap', 'top 85%');
    const ln = { trigger: '.pl', start: 'top 88%', end: 'top 50%', scrub: true, };
    gsap.fromTo('.pl i:first-child', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: ln });
    gsap.fromTo('.pl i:last-child', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...ln, start: 'top 80%', end: 'top 38%' } });
    reveal('.cap .s1', { opacity: 0, y: 30 }, '.s1', 'top 88%');
    $$('.cap .s2 p').forEach(p => reveal(p, { opacity: 0, y: 24 }, p, 'top 92%', { duration: .8 }));
    scrub('.cap .cl img', { scale: 1.14 }, { scale: 1 }, '.cap', 'top bottom', 'bottom bottom');

    // 04 how: heading and closing paragraph
    rise('h-how', '#h-how', 'top 90%');
    reveal('.how .after p, .how .after .go', { opacity: 0, y: 30 }, '.after', 'top 85%', { stagger: .12 });

    // 05 invitation
    rise('h-inv', '#h-inv');
    reveal('.inv .p, .inv .bs', { opacity: 0, y: 28 }, '.inv .p', 'top 90%', { stagger: .14 });
  });

  // wide screens only: the second figure drifts at another speed, the rail glides sideways
  mm.add(`(min-width: 901px) and ${NO_MOTION}`, () => {
    gsap.fromTo('.beyond .tall', { y: 90 }, { y: -70, ease: 'none', scrollTrigger: { trigger: '.beyond', start: 'top bottom', end: 'bottom top', scrub: true } });
    scrub('.beyond .tall img', { yPercent: -8 }, { yPercent: 8 }, '.tall');
    const tr = $('#track');
    const dist = () => Math.max(0, tr.scrollWidth - innerWidth + innerWidth * .04);
    gsap.fromTo(tr, { x: () => innerWidth * .12 }, { x: () => -dist() * .55, ease: 'none', scrollTrigger: { trigger: '#rail', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });

  // 04 pinned stage: wide, tall enough, motion allowed
  mm.add(`(min-width: 901px) and (min-height: 640px) and ${NO_MOTION}`, () => {
    const how = $('#s4');
    how.classList.add('is-pinned');
    const st = $$('.st', how);
    gsap.set(st.slice(1), { clipPath: 'inset(100% 0 0 0)' });
    gsap.set(st.slice(1).map(s => $('.card', s)), { y: 60, opacity: 0 });
    gsap.set(st.slice(1).map(s => $('.num', s)), { y: 80, opacity: 0 });
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '#stage', start: 'top top+=' + $('.nav').offsetHeight, end: '+=260%', pin: true, scrub: .6, invalidateOnRefresh: true } });
    tl.fromTo('#tk', { scaleX: 0 }, { scaleX: 1 / 3, duration: .01 }, 0).to({}, { duration: .5 });
    [1, 2].forEach(i => {
      tl.to(st[i], { clipPath: 'inset(0% 0 0 0)', duration: 1 }, 's' + i)
        .to($('.card', st[i - 1]), { y: -40, opacity: 0, duration: .5 }, 's' + i)
        .to($('.num', st[i - 1]), { y: -60, opacity: 0, duration: .6 }, 's' + i)
        .to($('.num', st[i]), { y: 0, opacity: 1, duration: .7 }, 's' + i + '+=.45')
        .to($('.card', st[i]), { y: 0, opacity: 1, duration: .6 }, 's' + i + '+=.6')
        .to('#tk', { scaleX: (i + 1) / 3, duration: 1 }, 's' + i)
        .to({}, { duration: .5 });
    });
    ScrollTrigger.refresh();
    return () => { how.classList.remove('is-pinned'); gsap.set([...st, ...$$('.st .card'), ...$$('.st .num'), '#tk'], { clearProps: 'all' }); };
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
