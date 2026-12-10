// The Collection. Every finished layout lives in CSS; GSAP only plays towards it.
// No GSAP, reduced motion, narrow or short screens: finished screens, no pin, no letter splitting.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// hero video: reduced motion or data saver, only the poster is shown
{
  const v = $('#hv');
  const saver = navigator.connection && navigator.connection.saveData;
  if (v && (saver || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    v.pause();
    v.removeAttribute('autoplay');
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
  const mm = gsap.matchMedia();

  mm.add(NO_MOTION, () => {
    const lines = {};
    $$('[data-split]').forEach(h => { lines[h.id] = split(h); gsap.set(lines[h.id].flat(), { yPercent: 115 }); });
    const rise = (id, trigger, start = 'top 82%') => lines[id].forEach((cs, i) =>
      gsap.to(cs, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, delay: i * .12, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } }));
    const reveal = (target, from, trigger, start, extra = {}) =>
      gsap.fromTo(target, from, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', ...extra, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } });

    // 01 hero: the arch opens from the bottom
    gsap.set('#arch .in', { clipPath: 'inset(100% 0 0 0)' });
    gsap.set('#arch .in video', { scale: 1.25 });
    gsap.set(['#hs', '#hb'], { autoAlpha: 0, y: 24 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#arch .in', { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power2.inOut' }, 0)
      .to('#arch .in video', { scale: 1, duration: 2.2 }, 0);
    lines['h-hero'].forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .03 }, .4 + i * .16));
    tl.to(['#hs', '#hb'], { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, '-=.4');
    gsap.fromTo('#arch .in video', { yPercent: 0 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // 02 narrow/short: heading only
    mm.add('(max-width: 900px), (max-height: 639px)', () => rise('h-coll', '#h-coll', 'top 85%'));

    // 03 poster
    rise('h-pick', '#h-pick');
    gsap.fromTo('#rl', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#rl', start: 'top 92%', end: 'top 55%', scrub: true } });
    reveal('.pick .p', { opacity: 0, y: 28 }, '.pick .p', 'top 90%');
    reveal('.pick .cta', { opacity: 0, y: 20 }, '.pick .cta', 'top 95%', { duration: .8 });

    // 03b evaluation: the arch opens from the bottom, the two halves and the note rise in turn
    rise('h-eval', '#h-eval');
    gsap.set('#evarch .in', { clipPath: 'inset(100% 0 0 0)' });
    gsap.to('#evarch .in', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: '#evarch', start: 'top 85%', toggleActions: 'play none none reverse' } });
    gsap.fromTo('#evarch img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#evarch', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('[data-ev]').forEach(el => reveal(el, { opacity: 0, y: 28 }, el, 'top 90%'));

    // 04 invitation: opens from an arch to the full frame
    rise('h-inv', '#h-inv', 'top 85%');
    gsap.fromTo('#ibg', { clipPath: 'inset(12% 30% 0% 30% round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'none', scrollTrigger: { trigger: '.inv', start: 'top 85%', end: 'top 10%', scrub: true } });
    gsap.fromTo('#ibg img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.inv', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    reveal('.inv .r', { opacity: 0, y: 28 }, '.inv .r', 'top 92%');
  });

  // 02 pinned, horizontal: wide, tall enough, motion allowed
  mm.add(`(min-width: 901px) and (min-height: 640px) and ${NO_MOTION}`, () => {
    const lines = $$('#h-coll .chc');
    gsap.to(lines, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, scrollTrigger: { trigger: '#pin', start: 'top 70%', toggleActions: 'play none none reverse' } });
    const tr = $('#ctrack'), dist = () => tr.scrollWidth - innerWidth;
    const tw = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#pin', start: 'top top+=' + $('.nav').offsetHeight, end: () => '+=' + (dist() * 1.15), pin: true, scrub: .7, invalidateOnRefresh: true, onUpdate: s => {
      $('#bar').style.transform = 'scaleX(' + s.progress + ')';
      const k = Math.min(3, Math.max(0, Math.round(s.progress * dist() / innerWidth + .0001)));
      const c = $('#cnt');
      c.style.opacity = k >= 1 ? 1 : 0;
      if (k >= 1) c.textContent = '0' + k + ' / 03';
    } } });
    $$('.pn:not(.p0)').forEach(p => {
      gsap.fromTo($$('[data-t]', p), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left 72%', toggleActions: 'play none none reverse' } });
      gsap.fromTo($('.m img', p), { xPercent: -8, scale: 1.12 }, { xPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
      gsap.fromTo($('.d', p), { y: 50 }, { y: -40, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
