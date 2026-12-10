// Property Owners. Every finished layout lives in CSS; GSAP only plays towards it.
// No GSAP, reduced motion, narrow or short screens: the finished screens, no pin, no letter splitting.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const NO_MOTION = '(prefers-reduced-motion: no-preference)';
  const navH = () => $('.nav').offsetHeight;
  // words keep together, letters sit in a mask; a screen reader still gets the whole line from aria-label
  const split = h => {
    const html = h.innerHTML;
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    const lines = $$('.ln', h).map(ln => {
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
    return { lines, restore: () => { h.innerHTML = html; h.removeAttribute('aria-label'); } };
  };
  const scrub = (target, from, to, trigger, start = 'top bottom', end = 'bottom top') =>
    gsap.fromTo(target, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true } });

  const mm = gsap.matchMedia();
  mm.add(NO_MOTION, () => {
    const parts = {};
    $$('h1, h2', $('main')).forEach(h => { parts[h.id] = split(h); gsap.set(parts[h.id].lines.flat(), { yPercent: 115 }); });
    const rise = (id, trigger, start = 'top 82%') => parts[id].lines.forEach((cs, i) =>
      gsap.to(cs, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, delay: i * .12, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } }));

    // new headings: first line rises letter by letter, then the italic line glides in from the left; replays on every entry
    const reveal = (id, trigger, start = 'top 85%') => {
      const [, l2] = $$('.ln', $('#' + id)), [c1, c2] = parts[id].lines;
      gsap.set(l2, { x: -80 });
      const tl = gsap.timeline({ paused: true })
        .to(c1, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .035 }, 0)
        .to(c2, { yPercent: 0, duration: 1, ease: 'power3.out', stagger: .04 }, 1.1)
        .to(l2, { x: 0, duration: 1.5, ease: 'power3.out' }, 1.1);
      // plays every time the heading comes into view, resets when it leaves
      ScrollTrigger.create({ trigger, start, end: 'bottom top', onEnter: () => tl.restart(), onEnterBack: () => tl.restart(), onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0) });
    };

    // 01 hero plays on load
    gsap.set('#hph', { clipPath: 'inset(100% 0 0 0)' });
    gsap.set('#hph img', { scale: 1.25 });
    gsap.set(['#hs', '#hb'], { autoAlpha: 0, y: 24 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#hph', { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power2.inOut' }, 0)
      .to('#hph img', { scale: 1, duration: 1.8, ease: 'power2.out' }, 0);
    parts['h-hero'].lines.forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .035 }, .25 + i * .14));
    tl.to(['#hs', '#hb'], { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, '-=.4');

    // 02 cost
    rise('h-cost', '#h-cost');
    scrub('#cph img', { yPercent: -6 }, { yPercent: 6 }, '#cph');
    // pause: opens from a frame, slow parallax
    scrub('#vista .vimg', { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1 }, '#vista');
    gsap.fromTo('#vista', { clipPath: 'inset(10% 7% 10% 7%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '#vista', start: 'top 90%', end: 'top 15%', scrub: true } });
    // 03 heading (the slices are in the pinned block below)
    rise('h-own', '#h-own', 'top 90%');
    // 03a which properties suit: photo opens from the bottom, criteria arrive in pairs
    reveal('h-suit', '#h-suit', 'top 85%');
    gsap.set('#sph', { clipPath: 'inset(100% 0 0 0)' });
    gsap.to('#sph', { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '#sph', start: 'top 85%', toggleActions: 'play none none reverse' } });
    scrub('#sph img', { scale: 1.18 }, { scale: 1 }, '#sph');
    $$('.crit li').forEach((li, i) => gsap.from(li, { opacity: 0, y: 18, duration: .7, delay: (i % 2) * .08, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%', toggleActions: 'play none none reverse' } }));
    // 03b valued: the equation arrives term by term, the count runs up to 200,000, the band photo wipes in
    reveal('h-val', '#h-val', 'top 85%');
    gsap.from('#eq .t, #eq .op', { opacity: 0, y: 36, duration: .9, stagger: .18, ease: 'power3.out', scrollTrigger: { trigger: '#eq', start: 'top 85%', toggleActions: 'play none none reverse' } });
    const cnum = $('#cnum'), cnt = { v: 0 };
    cnum.textContent = '0';
    ScrollTrigger.create({ trigger: '#eq', start: 'top 80%', once: true, onEnter: () => gsap.to(cnt, { v: 200000, duration: 2, ease: 'power2.out', onUpdate: () => { cnum.textContent = Math.round(cnt.v).toLocaleString('en-US'); } }) });
    gsap.set('#bph', { clipPath: 'inset(0 100% 0 0)' });
    gsap.to('#bph', { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: '#bph', start: 'top 85%', toggleActions: 'play none none reverse' } });
    scrub('#bph img', { scale: 1.15 }, { scale: 1 }, '#bph');
    gsap.from('.band .bcard', { opacity: 0, y: 30, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.band .bcard', start: 'top 92%', toggleActions: 'play none none reverse' } });
    // 03c after GPA: the ring draws its 10%, figures arrive, photo opens from the bottom
    reveal('h-aft', '#h-aft', 'top 85%');
    gsap.fromTo('#arc', { strokeDasharray: '0 100' }, { strokeDasharray: '10 90', duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '#ring', start: 'top 75%', toggleActions: 'play none none reverse' } });
    gsap.from('#ring .rr > *', { opacity: 0, y: 20, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '#ring', start: 'top 75%', toggleActions: 'play none none reverse' } });
    gsap.set('#aph', { clipPath: 'inset(100% 0 0 0)' });
    gsap.to('#aph', { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '#aph', start: 'top 88%', toggleActions: 'play none none reverse' } });
    // 04 lines draw, names brighten
    rise('h-intel', '#h-intel');
    $$('.intel .row').forEach(r => {
      scrub($('.rl', r), { scaleX: 0 }, { scaleX: 1 }, r, 'top 88%', 'top 55%');
      scrub([$('dt', r), $('dd', r)], { opacity: .28, y: 18 }, { opacity: 1, y: 0, stagger: .1 }, r, 'top 85%', 'top 50%');
    });
    // 05 the line draws, the dot rides it, steps hang down in turn
    rise('h-jr', '#h-jr');
    const st = { trigger: '#route', start: 'top 85%', end: 'top 35%', scrub: true };
    gsap.fromTo('#route .rl', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st });
    gsap.fromTo('#route .rd', { left: '0%' }, { left: '100%', ease: 'none', scrollTrigger: st });
    $$('.step').forEach(s => gsap.fromTo(s, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 88%', toggleActions: 'play none none reverse' } }));
    scrub('#cph2 img', { yPercent: -5 }, { yPercent: 5 }, '#cph2');
    gsap.fromTo('.close p, .close .btn', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.close', start: 'top 85%', toggleActions: 'play none none reverse' } });

    return () => { Object.values(parts).forEach(p => p.restore()); cnum.textContent = '200,000'; };
  });

  // 02: the two closing lines drift apart; needs room, desktop only
  mm.add(NO_MOTION + ' and (min-width: 901px)', () => {
    $$('[data-drift]').forEach(el => { const d = +el.dataset.drift; scrub(el, { x: -d * .6 }, { x: d }, '.say'); });
  });

  // 03: pinned stage, large and tall screens only. One photo in eight slices; two slide away and fade
  mm.add(NO_MOTION + ' and (min-width: 901px) and (min-height: 640px)', () => {
    const sl = $$('.sl'), sold = $$('.sl.sold');
    gsap.set(sl, { clipPath: 'inset(100% 0 0 0)' });
    gsap.set(sold, { opacity: 1, filter: 'none' });
    gsap.set('#t2', { opacity: .28 });
    gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '#stage', start: () => 'top top+=' + navH(), end: '+=190%', pin: true, scrub: .6, invalidateOnRefresh: true, refreshPriority: 1 } })
      .to({}, { duration: .3 })
      .to(sl, { clipPath: 'inset(0% 0 0 0)', duration: 1, stagger: .1 })
      .to({}, { duration: .4 })
      .to(sl, { x: i => i * 10, duration: .8 }, 'split')
      .to(sold, { x: i => (6 + i) * 10 + 70, filter: 'grayscale(1) sepia(.35) brightness(1.1)', opacity: .55, duration: 1.1 }, 'split+=.3')
      .to('#t1', { opacity: .3, duration: .8 }, 'split+=.4')
      .to('#t2', { opacity: 1, duration: .8 }, 'split+=.6')
      .to({}, { duration: .8 });
    return () => gsap.set([sl, '#t1', '#t2'], { clearProps: 'all' });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
}
