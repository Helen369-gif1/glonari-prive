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

// Home 04: one pinned scene, the photo always fills the screen. All motion is tied to scroll (scrub) and plays back upwards.
// The static layout lives in CSS; without GSAP, with reduced motion or on very short screens: three photos in a row, then the dark block.
if (window.gsap && window.ScrollTrigger && document.querySelector('.coll-stage')) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const mm4 = gsap.matchMedia();
  mm4.add('(min-height: 480px) and (prefers-reduced-motion: no-preference)', () => {
    const root = document.documentElement;
    const stage = document.querySelector('.coll-stage');
    const slides = [...stage.querySelectorAll('.slide')];
    const media = slides.map(f => f.querySelector('.slide-media'));
    const pics = slides.map(f => f.querySelector('picture'));
    const imgs = slides.map(f => f.querySelector('img'));
    const link = stage.querySelector('.coll-link');
    const note = stage.querySelector('.coll-note');
    const [t1, t2] = stage.querySelectorAll('.s1 .t');
    const t3 = stage.querySelector('.s2 .t'), t4 = stage.querySelector('.s3 .t');
    const TOTAL = 12.7;

    root.classList.add('has-coll');
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage, start: 'top top', end: () => '+=' + Math.round(innerHeight * 0.4 * TOTAL),
        pin: true, scrub: 1.6, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });
    const show = (el, at, dur = 0.8) => tl.fromTo(el, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: dur, ease: 'power2.out' }, at);
    const hide = (el, at, dur = 0.6) => tl.fromTo(el, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -16, duration: dur, ease: 'power1.in' }, at);

    // every photo slowly comes closer the whole way
    imgs.forEach(img => tl.fromTo(img, { scale: 1 }, { scale: 1.1, duration: TOTAL }, 0));

    show(t1, 0); hide(t1, 1.5);
    show(t2, 2.0); hide(t2, 3.4);
    // next photo opens as a window from the centre; the old one dims
    const open = (i, at) => {
      tl.fromTo(slides[i], { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'sine.inOut' }, at)
        .fromTo(pics[i], { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'sine.out' }, at)
        .fromTo(media[i - 1], { filter: 'brightness(1)' }, { filter: 'brightness(0.55)', duration: 1.8, ease: 'sine.inOut' }, at);
    };
    open(1, 3.7);
    show(t3, 5.0); hide(t3, 6.4);
    open(2, 6.6);
    tl.fromTo([slides[0], slides[1]], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01 }, 8.5);
    show(t4, 8.0); hide(t4, 9.4);
    // the last photo rises and narrows into a frame at the top, Midnight opens below
    const frame = () => {
      const W = stage.offsetWidth, H = stage.offsetHeight;
      const hh = parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 84;
      const top = hh + 20, h = H * 0.33;
      return { top, left: W * 0.25, right: W * 0.25, bottom: H - top - h };
    };
    tl.fromTo(media[2], { top: 0, left: 0, right: 0, bottom: 0 },
      { top: () => frame().top, left: () => frame().left, right: () => frame().right, bottom: () => frame().bottom, duration: 1.6, ease: 'sine.inOut' }, 9.6);
    tl.fromTo(link, { autoAlpha: 0, y: 22, '--u': '0%' }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 11.0);
    tl.fromTo(link, { '--u': '0%' }, { '--u': '100%', duration: 0.5 }, 11.5);
    tl.fromTo(note, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 11.9);
    tl.to({}, { duration: 0.3 }, 12.4);

    return () => {
      root.classList.remove('has-coll');
      gsap.set([...media, ...pics, ...imgs, ...slides, t1, t2, t3, t4, link, note], { clearProps: 'all' });
    };
  });
  // two pins in a row: recompute once everything has loaded
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// Home 05: the heading appears letter by letter once, when the screen comes into view (no scrub). Words never break; a screen reader gets the whole line.
if (window.gsap && window.ScrollTrigger && document.querySelector('.gia h2')) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const h = document.querySelector('.gia h2');
    const text = h.textContent.trim();
    h.innerHTML = '<span class="sr">' + text + '</span>' + text.split(/\s+/).map(w =>
      '<span class="w" aria-hidden="true">' + [...w].map(c => '<span class="ch">' + c + '</span>').join('') + '</span>').join(' ');
    gsap.fromTo(h.querySelectorAll('.ch'), { yPercent: 115 }, {
      yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: { amount: 0.45 },
      scrollTrigger: { trigger: h, start: 'top 80%', once: true },
    });
    return () => { h.textContent = text; };
  });
}
