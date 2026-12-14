// Home 02–08. Every finished layout lives in CSS; GSAP only plays towards it (never from a hidden base).
// No GSAP, reduced motion, narrow or short screens: the finished screens, no pin, no letter splitting.
const NO_MOTION = '(prefers-reduced-motion: no-preference)';
const HEADS = '.what h2, .how h2, .quiet h2, .many h2, .evolve h3, .gia h2, .diag-t, .more';
const heads = [...document.querySelectorAll(HEADS)];
if (window.gsap && window.ScrollTrigger && heads.length) {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  const navH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 84;
  // words keep together, letters sit in a mask; a screen reader still gets the whole line from aria-label
  const split = el => {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    const html = el.innerHTML;
    const isHead = /^H[1-6]$/.test(el.tagName);
    const found = [...el.querySelectorAll('.ln')];
    const lines = found.length ? found : [el];
    if (isHead) el.setAttribute('aria-label', text);
    lines.forEach(line => {
      const t = line.textContent;
      line.textContent = '';
      if (!isHead && line === el) { const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = t; line.appendChild(sr); }
      t.replace(/\s+/g, ' ').trim().split(' ').forEach((w, i, a) => {
        const word = document.createElement('span');
        word.className = 'chw';
        word.setAttribute('aria-hidden', 'true');
        [...w].forEach(c => { const s = document.createElement('span'); s.className = 'chc'; s.textContent = c; word.appendChild(s); });
        line.appendChild(word);
        if (i < a.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
    return { lines: lines.map(l => [...l.querySelectorAll('.chc')]), restore: () => { el.innerHTML = html; el.removeAttribute('aria-label'); } };
  };

  const mm = gsap.matchMedia();

  // headings 02 and 03: letters rise out of a mask one line after another, and the lines keep drifting slowly while the heading is on screen
  mm.add(NO_MOTION, () => {
    const done = [];
    document.querySelectorAll(HEADS).forEach(h => {
      const sp = split(h);
      done.push(sp.restore);
      sp.lines.forEach((chars, i) => {
        gsap.fromTo(chars, { yPercent: 115 }, {
          yPercent: 0, duration: 0.9, ease: 'power3.out', stagger: 0.035, delay: h.matches('.evolve h3') ? 0 : i * 0.12,
          scrollTrigger: { trigger: chars[0].closest('.ln') || h, start: 'top 88%', toggleActions: 'play none none reverse' },
        });
      });
    });
    return () => done.forEach(r => r());
  });
  mm.add(NO_MOTION + ' and (min-width: 769px)', () => {
    document.querySelectorAll('[data-drift]').forEach(el => {
      const d = +el.dataset.drift;
      gsap.fromTo(el, { x: -d * 0.6 }, { x: d, ease: 'none', scrollTrigger: { trigger: el.closest('h2'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    return () => gsap.set('[data-drift]', { clearProps: 'all' });
  });

  // 01: the hero melts into a warm haze while the light panel of 01b slides over it
  mm.add(NO_MOTION, () => {
    gsap.timeline({ scrollTrigger: { trigger: '.flow', start: 'top 62%', end: 'top 15%', scrub: true } })
      .fromTo('.hero-mist', { opacity: 0 }, { opacity: 0.7, ease: 'none' }, 0)
      .fromTo('.hero-in', { opacity: 1, y: 0 }, { opacity: 0, y: -40, ease: 'none' }, 0);
    return () => gsap.set('.hero-mist, .hero-in', { clearProps: 'all' });
  });

  // 05: the photos drift inside their frames at different speeds, the route line draws from left to right with a dot at its tip
  mm.add(NO_MOTION, () => {
    document.querySelectorAll('[data-in]').forEach(i => {
      const k = +i.dataset.in / 8;
      gsap.fromTo(i, { yPercent: -k }, { yPercent: k, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    const st = { trigger: '.route', start: 'top 85%', end: 'top 35%', scrub: true };
    gsap.fromTo('.route', { '--rp': 0, '--rx': '0%' }, { '--rp': 1, '--rx': '100%', ease: 'none', scrollTrigger: st });
    return () => { gsap.set('[data-in], .route', { clearProps: 'all' }); };
  });

  // 06: pinned scene. The photo always fills the stage; the next one comes through a warm haze; the names rise letter by letter;
  // at the end the photo narrows into a window and the closing text appears under it on flat Obsidian.
  mm.add(NO_MOTION + ' and (min-width: 901px) and (min-height: 640px)', () => {
    const stage = document.getElementById('coll-stage');
    root.classList.add('has-coll');
    const sp = [0, 1, 2, 3].map(n => split(stage.querySelector('.t' + n)));
    const t = sp.map(x => x.lines);
    const photos = stage.querySelectorAll('.ph'), imgs = stage.querySelectorAll('.ph img');
    const cend = stage.querySelector('.cend');
    t.flat(2).forEach(c => gsap.set(c, { yPercent: 115 }));
    gsap.set(imgs, { scale: 1.1 });
    gsap.set('.ph.p2, .ph.p3', { autoAlpha: 0 });
    gsap.set(cend, { autoAlpha: 0 });
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: stage, start: () => 'top ' + navH() + 'px', end: () => '+=' + Math.round(stage.offsetHeight * 5.2), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    const show = n => t[n].forEach((c, i) => tl.to(c, { yPercent: 0, stagger: 0.025, duration: 0.7, ease: 'power3.out' }, i ? '<.15' : '>'));
    const hide = n => tl.to(t[n].flat(), { yPercent: -115, stagger: 0.01, duration: 0.5 });
    const haze = p => tl.to('.mist', { opacity: 0.85, duration: 0.5 }).to(p, { autoAlpha: 1, duration: 0.01 }).to('.mist', { opacity: 0, duration: 0.6 });
    show(0); tl.to({}, { duration: 0.7 }); hide(0);
    show(1); tl.to({}, { duration: 0.7 }); hide(1);
    haze('.ph.p2'); show(2); tl.to({}, { duration: 0.7 }); hide(2);
    haze('.ph.p3'); show(3); tl.to({}, { duration: 0.7 }); hide(3);
    tl.to(photos, { clipPath: 'inset(7% 27% 52% 27%)', duration: 1.4 }, 'win')
      .to(imgs, { scale: 1, duration: 1.4 }, 'win')
      .to(cend, { autoAlpha: 1, duration: 0.8 }, 'win+.7')
      .to({}, { duration: 1 });
    return () => {
      root.classList.remove('has-coll');
      sp.forEach(x => x.restore());
      gsap.set([photos, imgs, cend, '.mist'], { clearProps: 'all' });
    };
  });

  // 08: the photo moves slower than the text, which rises into place (wide layout only)
  mm.add(NO_MOTION + ' and (min-width: 901px) and (min-aspect-ratio: 1/1)', () => {
    const inv = document.querySelector('.inv');
    gsap.fromTo('.inv-photo', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: inv, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.inv-in', { y: 90 }, { y: 0, ease: 'none', scrollTrigger: { trigger: inv, start: 'top bottom', end: 'top 20%', scrub: true } });
    return () => gsap.set('.inv-photo, .inv-in', { clearProps: 'all' });
  });

  // pinned scenes change the page height: measure again once everything is loaded
  // triggers are made in code order, not page order: sort them by position so the pinned scenes above push the later ones down correctly
  const settle = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
  addEventListener('load', settle);
  document.fonts?.ready.then(settle);
}

// 02b video: loaded and played only while on screen; the poster photo under it stays if the video is off, fails or motion is reduced
{
  const v = document.querySelector('.pl-ph video');
  const calm = matchMedia('(prefers-reduced-motion: no-preference)');
  if (v && !(navigator.connection && navigator.connection.saveData)) {
    v.addEventListener('playing', () => v.classList.add('is-playing'));
    v.addEventListener('error', () => v.classList.remove('is-playing'));
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && calm.matches) {
        if (!v.getAttribute('src')) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    }), { rootMargin: '200px' }).observe(v.parentElement);
  }
}