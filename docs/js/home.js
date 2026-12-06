// Home 02: photos open bottom-to-top every time their block scrolls into view,
// and close again once it is fully out of view. Without JS (or with reduced motion) they are visible from the start.
const photos = document.querySelectorAll('.reveal-photo');
if (photos.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      const photo = e.target.querySelector('.reveal-photo');
      if (e.isIntersecting && e.intersectionRatio >= 0.15) photo.classList.add('is-in');
      else if (!e.isIntersecting) photo.classList.remove('is-in');
    }
  }, { threshold: [0, 0.15] });
  photos.forEach(p => io.observe(p.parentElement));
}

// Home 03: pinned scene. The final composition lives in CSS; GSAP only plays towards it.
// No GSAP, reduced motion, narrow or short screens: the finished screen, no pin.
if (window.gsap && window.ScrollTrigger && document.querySelector('.philo-stage')) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    const root = document.documentElement;
    root.classList.add('has-scenes');
    const stage = document.querySelector('.philo-stage');
    const L = '.ph-l', R = '.ph-r', photo = '.philo-photo', texts = ['.philo-sub', '.philo-body'];
    const half = () => document.querySelector(photo).offsetWidth / 2 - 8;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage, start: 'top top', end: () => '+=' + Math.round(innerHeight * 1.2),
        pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });
    tl.fromTo(L, { x: () => half() }, { x: 0, duration: 0.6, ease: 'power2.inOut' }, 0)
      .fromTo(R, { x: () => -half() }, { x: 0, duration: 0.6, ease: 'power2.inOut' }, 0)
      .fromTo(photo, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.inOut' }, 0.04)
      .fromTo('.philo-line', { opacity: 1 }, { opacity: 0, duration: 0.1 }, 0.5)
      .fromTo(texts, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.08 }, 0.66)
      .to({}, { duration: 0.1 });
    return () => { root.classList.remove('has-scenes'); };
  });
}

// Home 04: pinned scene, three residence photos swap under a curtain wipe.
// Final/static layout lives in CSS; without GSAP, with reduced motion or on narrow/short screens: three photos in a row.
if (window.gsap && window.ScrollTrigger && document.querySelector('.coll-stage')) {
  gsap.registerPlugin(ScrollTrigger);
  const mm4 = gsap.matchMedia();
  mm4.add('(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    const root = document.documentElement;
    root.classList.add('has-coll');
    const photos = [...document.querySelectorAll('.coll .res')];
    const names = [...document.querySelectorAll('.coll-names button')];
    let cur = -1;
    const setActive = i => {
      if (i === cur) return;
      cur = i;
      names.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    };
    setActive(0);
    // timeline units: hold .35 | wipe .8 | hold .4 | wipe .8 | hold .35  (total 2.7 over ~2.1 screen heights)
    const TOTAL = 2.7, MID = [0.175, 1.35, 2.525], SWITCH = [0.75 / TOTAL, 1.95 / TOTAL];
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.coll-stage', start: 'top top', end: () => '+=' + Math.round(innerHeight * 2.1),
        pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: self => setActive(self.progress < SWITCH[0] ? 0 : self.progress < SWITCH[1] ? 1 : 2),
      },
    });
    const img = i => photos[i].querySelector('img');
    const wipe = (i, at) => {
      tl.fromTo(photos[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.inOut' }, at)
        .fromTo(img(i), { scale: 1.18, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 0.8, ease: 'power2.out' }, at)
        .fromTo(img(i - 1), { scale: 1 }, { scale: 1.06, duration: 0.8, ease: 'power1.in' }, at);
    };
    wipe(1, 0.35);
    wipe(2, 1.55);
    tl.to({}, { duration: 0.35 }, 2.35);
    const st = tl.scrollTrigger;
    const handlers = names.map((b, i) => {
      const h = () => scrollTo({ top: st.start + (MID[i] / TOTAL) * (st.end - st.start), behavior: 'smooth' });
      b.addEventListener('click', h);
      return h;
    });
    return () => {
      names.forEach((b, i) => b.removeEventListener('click', handlers[i]));
      root.classList.remove('has-coll');
    };
  });
  // two pins in a row: recompute once everything has loaded
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
