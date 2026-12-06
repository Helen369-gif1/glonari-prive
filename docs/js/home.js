// Home 02–05. Every finished layout lives in CSS; GSAP only plays towards it (never from a hidden base).
// No GSAP, reduced motion, narrow or short screens: the finished screens, no pin, no letter splitting.
const NO_MOTION = '(prefers-reduced-motion: no-preference)';
const HEADS = '.two h2, .quiet h2, .many h2, .evolve h3';
const heads = [...document.querySelectorAll(HEADS)];
if (window.gsap && window.ScrollTrigger && heads.length) {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  const navH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 84;
  // words keep together, letters sit in a mask; a screen reader still gets the whole line from aria-label
  const split = el => {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    const html = el.innerHTML;
    el.setAttribute('aria-label', text);
    el.querySelectorAll('.ln').forEach(line => {
      const t = line.textContent;
      line.textContent = '';
      t.trim().split(' ').forEach((w, i, a) => {
        const word = document.createElement('span');
        word.className = 'chw';
        word.setAttribute('aria-hidden', 'true');
        [...w].forEach(c => { const s = document.createElement('span'); s.className = 'chc'; s.textContent = c; word.appendChild(s); });
        line.appendChild(word);
        if (i < a.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
    return { lines: [...el.querySelectorAll('.ln')].map(l => [...l.querySelectorAll('.chc')]), restore: () => { el.innerHTML = html; el.removeAttribute('aria-label'); } };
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
          scrollTrigger: { trigger: chars[0].closest('.ln'), start: 'top 88%', toggleActions: 'play none none reverse' },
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

  // 02: pinned stage, two compositions, counter 01 / 02
  mm.add(NO_MOTION + ' and (min-width: 901px) and (min-height: 640px)', () => {
    const stage = document.getElementById('cards');
    const A = stage.querySelector('.card-a'), B = stage.querySelector('.card-b');
    const cnt = document.getElementById('cards-count');
    root.classList.add('has-cards');
    const sa = split(A.querySelector('.tt')), sb = split(B.querySelector('.tt'));
    const aTx = A.querySelectorAll('.ey,.tx'), bTx = B.querySelectorAll('.ey,.tx');
    const phA = A.querySelector('.ph'), phB = B.querySelector('.ph');
    const imgA = phA.querySelector('img'), imgB = phB.querySelector('img');
    gsap.set([sa.lines, sb.lines].flat(2), { yPercent: 115 });
    gsap.set(phA, { clipPath: 'inset(0% 50% 0% 50%)' });
    gsap.set(phB, { clipPath: 'inset(50% 0% 50% 0%)' });
    gsap.set([imgA, imgB], { scale: 1.25 });
    gsap.set([aTx, bTx], { autoAlpha: 0, y: 24 });
    gsap.set(B, { autoAlpha: 0 });
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: stage, start: () => 'top ' + navH() + 'px', end: () => '+=' + Math.round(stage.offsetHeight * 4.2),
        pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: s => { cnt.textContent = s.progress < 0.5 ? '01 / 02' : '02 / 02'; },
      },
    });
    tl.to(phA, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2 })
      .to(imgA, { scale: 1, duration: 1.6 }, '<')
      .to(sa.lines[0], { yPercent: 0, stagger: 0.04, duration: 0.8 }, '-=.6')
      .to(sa.lines[1], { yPercent: 0, stagger: 0.04, duration: 0.8 }, '<.2')
      .to(aTx, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=.5')
      .to({}, { duration: 1.1 })
      .to(sa.lines.flat(), { yPercent: -115, stagger: 0.02, duration: 0.6 })
      .to(aTx, { autoAlpha: 0, y: -24, duration: 0.5 }, '<')
      .to(phA, { clipPath: 'inset(0% 50% 0% 50%)', duration: 1 }, '<.2')
      .set(A, { autoAlpha: 0 }).set(B, { autoAlpha: 1 })
      .to(phB, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2 })
      .to(imgB, { scale: 1, duration: 1.6 }, '<')
      .to(sb.lines[0], { yPercent: 0, stagger: 0.03, duration: 0.8 }, '-=.6')
      .to(sb.lines[1], { yPercent: 0, stagger: 0.03, duration: 0.8 }, '<.2')
      .to(bTx, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=.5')
      .to({}, { duration: 1.6 });
    return () => {
      root.classList.remove('has-cards');
      sa.restore(); sb.restore();
      gsap.set([A, B, phA, phB, imgA, imgB, aTx, bTx], { clearProps: 'all' });
      cnt.textContent = '01 / 02';
    };
  });

  // 02 on narrow or short screens: the photos open from the bottom edge when they come into view
  mm.add(NO_MOTION + ' and (max-width: 900px), ' + NO_MOTION + ' and (max-height: 639px)', () => {
    root.classList.add('js-reveal');
    const items = [...document.querySelectorAll('.cards .card')];
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const photo = e.target.querySelector('.reveal-photo');
        if (e.isIntersecting && e.intersectionRatio >= 0.15) photo.classList.add('is-in');
        else if (!e.isIntersecting) photo.classList.remove('is-in');
      }
    }, { threshold: [0, 0.15] });
    items.forEach(c => io.observe(c));
    return () => { io.disconnect(); root.classList.remove('js-reveal'); items.forEach(c => c.querySelector('.reveal-photo').classList.remove('is-in')); };
  });

  // 03: the line draws to its dot, the question appears word by word, the two closing lines drift apart
  mm.add(NO_MOTION, () => {
    const rule = document.querySelector('.rule');
    gsap.timeline({ scrollTrigger: { trigger: rule, start: 'top 85%', end: 'top 35%', scrub: true } })
      .fromTo(rule, { '--rp': 0, '--rd': 0 }, { '--rp': 1, duration: 0.9, ease: 'none' })
      .to(rule, { '--rd': 1, duration: 0.1, ease: 'none' });
    const q = document.getElementById('quiet-q');
    const text = q.textContent;
    q.innerHTML = text.split(' ').map(w => '<span class="wd">' + w + ' </span>').join('');
    gsap.fromTo(q.querySelectorAll('.wd'), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: q, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    // the two closing lines drift apart (first to the left, second to the right); the travel stays inside the page padding so no letter is cut
    const reach = Math.min(40, (parseFloat(getComputedStyle(document.querySelector('.quiet')).paddingLeft) || 20) * 0.7);
    document.querySelectorAll('.keep [data-slide]').forEach(el => {
      const dir = +el.dataset.slide;
      gsap.fromTo(el, { x: -dir * reach * 1.5 }, { x: dir * reach, ease: 'none', scrollTrigger: { trigger: '.keep', start: 'top 95%', end: 'bottom 25%', scrub: true } });
    });
    return () => { q.textContent = text; gsap.set('.keep [data-slide], .rule', { clearProps: 'all' }); };
  });

  // 04: pinned scene. Two doors (light and dark) slide apart and open the photo, the phrase rises word by word, then the photo dims.
  mm.add(NO_MOTION + ' and (min-width: 901px) and (min-height: 640px)', () => {
    const stage = document.getElementById('phil-stage');
    const say = document.getElementById('phil-say');
    const text = say.textContent;
    root.classList.add('has-phil');
    say.innerHTML = '<span class="sr">' + text + '</span>' + '<span class="say-in" aria-hidden="true">' + text.split(' ').map(w => '<span class="chw"><span class="chc">' + w + '</span></span>').join(' ') + '</span>';
    const words = say.querySelectorAll('.chc');
    gsap.set(words, { yPercent: 115 });
    gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: stage, start: () => 'top ' + navH() + 'px', end: () => '+=' + Math.round(stage.offsetHeight * 2.6), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    })
      .to({}, { duration: 0.5 })
      .to('.door.L', { xPercent: -100, duration: 1.4 }, 'a')
      .to('.door.R', { xPercent: 100, duration: 1.4 }, 'a')
      .fromTo('.phil-photo img', { scale: 1.18 }, { scale: 1, duration: 2 }, 'a')
      .to('.phil-photo .dim', { opacity: 0.38, duration: 1 }, 'a+.6')
      .to(words, { yPercent: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, 'a+1')
      .to({}, { duration: 1 })
      .to(words, { yPercent: -115, stagger: 0.03, duration: 0.6 })
      .to('.phil-photo .dim', { opacity: 0.8, duration: 0.6 }, '<');
    return () => {
      root.classList.remove('has-phil');
      say.textContent = text;
      gsap.set(['.door', '.phil-photo img', '.phil-photo .dim'], { clearProps: 'all' });
    };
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

  // pinned scenes change the page height: measure again once everything is loaded
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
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
