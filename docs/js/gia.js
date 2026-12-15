// Gia & Estate Management. Every finished layout lives in CSS; GSAP only plays towards it.
// Reduced motion or no GSAP: the finished screens, static phrase, poster only, no splitting.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 02 decorative input line: phrases taken from the paragraph, typed one after another
if (!RM) {
  const el = $('#ty');
  const F = ['the Privé program', 'residences', 'GPA', 'the way estate management works'];
  let i = 0, n = 0, dir = 1, t;
  const tick = () => {
    const w = F[i];
    n += dir;
    el.textContent = w.slice(0, n);
    let d = dir > 0 ? 70 : 34;
    if (dir > 0 && n === w.length) { dir = -1; d = 1800; }
    else if (dir < 0 && n === 0) { dir = 1; i = (i + 1) % F.length; d = 450; }
    t = setTimeout(tick, d);
  };
  new IntersectionObserver(e => { clearTimeout(t); if (e[0].isIntersecting) tick(); }).observe($('.ask'));
}

// videos: reduced motion or data saver, only the poster is shown
{
  const saver = navigator.connection && navigator.connection.saveData;
  if (saver || RM) $$('#pvid, #ivid').forEach(v => {
    v.pause();
    v.removeAttribute('autoplay');
    $$('source', v).forEach(s => s.remove());
    v.preload = 'none';
    v.load();
  });
  // invitation video: not a loop; plays once from the start every time it comes into view
  const iv = $('#ivid');
  if (iv && !saver && !RM) {
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { iv.currentTime = 0; iv.play().catch(() => {}); }
      else iv.pause();
    }), { threshold: .35 }).observe(iv);
  }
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
  const fade = (sel, start = 'top 92%') =>
    gsap.fromTo(sel, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: sel, start, toggleActions: 'play none none reverse' } });

  // 01 hero: photo rises from below, headline by letters, light parallax
  {
    gsap.set('#hph', { clipPath: 'inset(100% 0 0 0)' });
    gsap.set('#hph img', { scale: 1.2 });
    gsap.set('.hero .bt,.hero .btn,.hero .k', { autoAlpha: 0, y: 22 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero .k', { autoAlpha: 1, y: 0, duration: .7 }, 0)
      .to('#hph', { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power2.inOut' }, .2)
      .to('#hph img', { scale: 1, duration: 2.2 }, .2);
    lines['h-hero'].forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .03 }, .5 + i * .18));
    tl.to('.hero .bt,.hero .btn', { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, '-=.4');
    gsap.fromTo('#hph img', { yPercent: 0 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  rise('h-meet', '#h-meet');
  fade('.meet .p');
  fade('.ask');

  // pause: frame opens from an inset window, video settles from 1.18
  {
    const pad = () => parseFloat(getComputedStyle($('.team .pad')).paddingLeft) || 0;
    const st = { trigger: '#pause', start: 'top 85%', end: 'top 15%', scrub: true, invalidateOnRefresh: true };
    gsap.fromTo('#pause .fv', { clipPath: () => `inset(34% ${pad()}px)` }, { clipPath: 'inset(0% 0px)', ease: 'none', scrollTrigger: st });
    gsap.fromTo('#pause video', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: st });
  }

  rise('h-team', '#h-team');

  // 02 six services travel sideways (same mechanics as the owner steps on Home)
  gsap.matchMedia().add('(min-width: 901px) and (min-height: 600px)', () => {
    const pan = $('#pan'), track = $('.pan-track', pan), bar = $('.bar i', pan), cnt = $('.cnt', pan);
    pan.classList.add('is-pan');
    const travel = () => track.scrollWidth - pan.clientWidth;
    gsap.to(track, { x: () => -travel(), ease: 'none', scrollTrigger: { trigger: pan, start: () => 'top ' + $('.nav').offsetHeight + 'px', end: () => '+=' + travel(), pin: true, scrub: .7, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1,
      onUpdate: s => { bar.style.transform = `scaleX(${s.progress})`; cnt.textContent = `0${1 + Math.round(s.progress * 5)} / 06`; } } });
    return () => { pan.classList.remove('is-pan'); gsap.set(track, { clearProps: 'all' }); };
  });

  // 03 the arch: the dark photo rises as a wide dome and flattens to a straight edge
  gsap.fromTo('.ret', { borderRadius: () => `50% 50% 0 0 / ${Math.min(innerHeight * .3, innerWidth * .28)}px ${Math.min(innerHeight * .3, innerWidth * .28)}px 0 0` }, { borderRadius: '50% 50% 0 0 / 0px 0px 0 0', ease: 'none', scrollTrigger: { trigger: '.ret', start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true } });

  // 04 + 05 photos open slat by slat while the picture settles
  $$('.slats').forEach(ph => {
    gsap.timeline({ scrollTrigger: { trigger: ph, start: 'top 75%', toggleActions: 'play none none reverse' } })
      .fromTo($$('.sl i', ph), { scaleX: 1 }, { scaleX: 0, duration: .9, ease: 'power3.inOut', stagger: .11 })
      .fromTo($('img', ph), { scale: 1.35 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0);
  });

  // 06 who does what
  rise('h-who', '#h-who');
  ['#wpa', '#wpb'].forEach(id => gsap.fromTo(id, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: id, start: 'top 85%', toggleActions: 'play none none reverse' } }));
  gsap.fromTo('.who-ax', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.who-you', start: 'top 90%', end: 'top 55%', scrub: true } });

  gsap.fromTo('.inv', { clipPath: 'inset(14% 22% 14% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.inv', start: 'top 85%', end: 'top 20%', scrub: true } });
  rise('h-inv', '#h-inv', 'top 75%');
  fade('.inv .r');
  addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });

  // smooth inertial scroll, driven by the GSAP ticker so pinned/scrubbed parts stay in sync
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
