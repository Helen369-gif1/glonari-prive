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
        pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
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
