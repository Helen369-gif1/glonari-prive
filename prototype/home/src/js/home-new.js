const calm = matchMedia('(prefers-reduced-motion: no-preference)');

// plain answers: one question at a time; without JS all stay visible
{
  const deck = document.getElementById('deck'), nav = document.querySelector('.deck-nav');
  const items = [...deck.children], n = document.getElementById('deck-n');
  let at = 0;
  const show = i => {
    at = (i + items.length) % items.length;
    items.forEach((el, k) => { el.classList.toggle('on', k === at); el.inert = k !== at; });
    n.textContent = `0${at + 1} / 0${items.length}`;
  };
  deck.classList.add('is-deck'); nav.hidden = false; show(0);
  nav.querySelectorAll('button').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.step)));
}

if (window.gsap && window.ScrollTrigger) {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: true });
    document.querySelectorAll('.wipe').forEach(el => gsap.fromTo(el, { clipPath: 'inset(18% 12% 0% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub(el, 'top 95%', 'top 35%') }));
    // the small window of "one address" opens to the whole width
    gsap.fromTo('#grow', { clipPath: 'inset(16% 32% 16% 32%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub('#grow', 'top 80%', 'top 10%') });
    gsap.fromTo('#grow .q-b', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'none', scrollTrigger: scrub('#grow', 'top 40%', 'top 5%') });
  });
}
addEventListener('load', () => window.ScrollTrigger?.refresh());

// owners: three steps travel sideways, as on the Collection page
if (window.gsap && window.ScrollTrigger) {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 600px)', () => {
    const pan = document.getElementById('pan'), track = pan.querySelector('.pan-track');
    const bar = pan.querySelector('.bar i'), cnt = pan.querySelector('.cnt');
    const navH = () => document.querySelector('.nav').offsetHeight;
    pan.classList.add('is-pan');
    const travel = () => track.scrollWidth - pan.clientWidth;
    gsap.to(track, { x: () => -travel(), ease: 'none', scrollTrigger: { trigger: pan, start: () => 'top ' + navH() + 'px', end: () => '+=' + travel() * 1.15, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1,
      onUpdate: s => { bar.style.transform = `scaleX(${s.progress})`; cnt.textContent = `0${1 + Math.round(s.progress * 2)} / 03`; } } });
    return () => { pan.classList.remove('is-pan'); gsap.set(track, { clearProps: 'all' }); };
  });
  // Gia photos open slat by slat while the picture settles
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll('.slats').forEach(ph => {
      gsap.timeline({ scrollTrigger: { trigger: ph, start: 'top 75%', toggleActions: 'play none none reverse' } })
        .fromTo(ph.querySelectorAll('.sl i'), { scaleX: 1 }, { scaleX: 0, duration: 0.9, ease: 'power3.inOut', stagger: 0.11 })
        .fromTo(ph.querySelector('img'), { scale: 1.35 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0);
    });
  });
  addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
}
