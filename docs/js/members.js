// Members. Every finished layout lives in CSS; GSAP only plays towards it.
// No GSAP, reduced motion, narrow or short screens: the finished screens, no pin, no letter splitting.
// ScrollTriggers are created top to bottom in page order, so each pin is known before the blocks below it measure themselves.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];


// hero and film videos: reduced motion or data saver, only the poster is shown
{
  const saver = navigator.connection && navigator.connection.saveData;
  if (saver || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('video').forEach(v => {
      v.pause();
      v.removeAttribute('autoplay');
      v.removeAttribute('src');
      $$('source', v).forEach(s => s.remove());
      v.preload = 'none';
      v.load();
    });
  }
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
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
  const scrub = (target, from, to, trigger, start = 'top bottom', end = 'bottom top', extra = {}) =>
    gsap.fromTo(target, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true, ...extra } });
  const reveal = (target, from, trigger, start, extra = {}) =>
    gsap.fromTo(target, from, { opacity: 1, y: 0, x: 0, duration: .9, ease: 'power3.out', ...extra, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } });

  const mm = gsap.matchMedia();
  mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)', tall: '(min-height: 640px)' }, ctx => {
    const { motion, wide, tall } = ctx.conditions;
    if (!motion) return;
    const pinned = wide && tall;
    const how = $('#s4'), loc = $('#s4h');
    // final layouts first, so every trigger below measures the page as it will stay
    if (pinned) {
      how.classList.add('is-pinned');
      loc.classList.add('is-hz');
      $$('img', loc).forEach(i => { i.loading = 'eager'; });
    }

    const parts = {};
    $$('[data-split]').forEach(h => { parts[h.id] = split(h); gsap.set(parts[h.id].lines.flat(), { yPercent: 115 }); });
    // letters rise through their mask; replays on every entry. With containerAnimation the trigger is read along the horizontal scroll
    const rise = (id, trigger, start = 'top 82%', extra = {}) => parts[id].lines.forEach((cs, i) =>
      gsap.to(cs, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .03, delay: i * .12, scrollTrigger: { trigger, start, toggleActions: 'play none none reverse', ...extra } }));

    // 01 hero: both copies of the headline (ink and white) play in sync
    gsap.set('#hph', { clipPath: 'inset(0 0 0 100%)' });
    gsap.set('#hph .m', { scale: 1.2 });
    gsap.set(['#hs', '#hb'], { autoAlpha: 0, y: 24 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#hph', { clipPath: 'inset(0 0 0 0%)', duration: 1.4, ease: 'power2.inOut' }, 0)
      .to('#hph .m', { scale: 1, duration: 2, ease: 'power2.out' }, 0);
    ['h-hero', 'h-hero2'].forEach(id => parts[id].lines.forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .035 }, .35 + i * .16)));
    tl.to(['#hs', '#hb'], { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, '-=.5');
    scrub('#hph .m', { yPercent: 0 }, { yPercent: 6 }, '.hero', 'top top', 'bottom top');

    // 04 how: heading, the pinned stage (wide and tall screens), closing paragraph
    rise('h-how', '#h-how', 'top 90%');
    if (pinned) {
      const st = $$('.st', how);
      gsap.set(st.slice(1), { clipPath: 'inset(100% 0 0 0)' });
      gsap.set(st.slice(1).map(s => $('.card', s)), { y: 60, opacity: 0 });
      gsap.set(st.slice(1).map(s => $('.num', s)), { y: 80, opacity: 0 });
      const pin = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '#stage', start: () => 'top top+=' + navH(), end: '+=260%', pin: true, scrub: .6, invalidateOnRefresh: true } });
      pin.fromTo('#tk', { scaleX: 0 }, { scaleX: 1 / 3, duration: .01 }, 0).to({}, { duration: .5 });
      [1, 2].forEach(i => {
        pin.to(st[i], { clipPath: 'inset(0% 0 0 0)', duration: 1 }, 's' + i)
          .to($('.card', st[i - 1]), { y: -40, opacity: 0, duration: .5 }, 's' + i)
          .to($('.num', st[i - 1]), { y: -60, opacity: 0, duration: .6 }, 's' + i)
          .to($('.num', st[i]), { y: 0, opacity: 1, duration: .7 }, 's' + i + '+=.45')
          .to($('.card', st[i]), { y: 0, opacity: 1, duration: .6 }, 's' + i + '+=.6')
          .to('#tk', { scaleX: (i + 1) / 3, duration: 1 }, 's' + i)
          .to({}, { duration: .5 });
      });
    }
    reveal('.how .after p, .how .after .go', { opacity: 0, y: 30 }, '.after', 'top 85%', { stagger: .12 });

    // your estate manager: heading, then the photo opens slat by slat (as on Home and Gia)
    gsap.fromTo('.man h2, .man .tx', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.man', start: 'top 70%', toggleActions: 'play none none reverse' } });
    gsap.timeline({ scrollTrigger: { trigger: '#mph', start: 'top 75%', toggleActions: 'play none none reverse' } })
      .fromTo('#mph .sl i', { scaleX: 1 }, { scaleX: 0, duration: .9, ease: 'power3.inOut', stagger: .11 })
      .fromTo('#mph img', { scale: 1.35 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0);

    // 02 beyond
    rise('h-beyond', '#h-beyond');
    scrub('.beyond .big img', { yPercent: -8 }, { yPercent: 8 }, '.big');
    reveal('#card', { y: 70, opacity: 0 }, '.big', 'top 55%', { duration: 1 });
    if (wide) {
      scrub('.beyond .tall', { y: 90 }, { y: -70 }, '.beyond');
      scrub('.beyond .tall img', { yPercent: -8 }, { yPercent: 8 }, '.tall');
    }
    reveal('#say', { x: -30, opacity: 0 }, '#say', 'top 88%', { duration: 1 });

    // 03 capital flexibility: the photo stays, the lines draw, the paragraphs arrive
    rise('h-cap', '#h-cap', 'top 85%');
    const ln = { trigger: '.pl', start: 'top 88%', end: 'top 50%', scrub: true };
    gsap.fromTo('.pl i:first-child', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: ln });
    gsap.fromTo('.pl i:last-child', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...ln, start: 'top 80%', end: 'top 38%' } });
    reveal('.cap .s1', { opacity: 0, y: 30 }, '.s1', 'top 88%');
    $$('.cap .cf, .cap .dis').forEach(p => reveal(p, { opacity: 0, y: 28 }, p, 'top 92%'));
    scrub('.cap .sk img', { scale: 1.1 }, { scale: 1 }, '.cap', 'top bottom', 'bottom bottom');

    // 03g pause: no entrance; the film is simply there, drifts slightly upward with the scroll, and plays a single time (no loop, no replay)
    scrub('.gap video', { yPercent: 6 }, { yPercent: -6 }, '.gap');
    // every time a film's screen is entered (from above or below) it plays once from the start; on leaving it is rewound
    const playOncePer = (vid, trigger, start, end) => {
      const playOnce = () => { vid.currentTime = 0; const p = vid.play(); if (p) p.catch(() => {}); };
      const rewind = () => { vid.pause(); vid.currentTime = 0; };
      ScrollTrigger.create({ trigger, start, end, onEnter: playOnce, onEnterBack: playOnce, onLeave: rewind, onLeaveBack: rewind });
    };
    playOncePer($('#gvid'), '#s3g', 'top 85%', 'bottom 15%');

    // 03a numbers: one trigger, one movement
    rise('h-num', '#h-num', 'top 82%');
    gsap.timeline({ scrollTrigger: { trigger: '.numsec', start: 'top 62%', toggleActions: 'play none none reverse' } })
      .fromTo('.ledger .bar', { scaleX: 0 }, { scaleX: 1, duration: 1.2, stagger: .18, ease: 'power3.out' }, .2)
      .fromTo('.ledger .vl, .ledger .lb', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .7, stagger: .05, ease: 'power3.out' }, .4)
      .fromTo('.numsec .note', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 1);

    // 04a fee
    rise('h-fee', '#h-fee', 'top 85%');
    reveal('#fl2 li', { opacity: 0, y: 20 }, '#fl2', 'top 85%', { duration: .7, stagger: .09 });
    reveal('#opt li', { opacity: 0, y: 16 }, '#opt', 'top 92%', { duration: .7, stagger: .1 });
    reveal('#warn', { opacity: 0, y: 20 }, '#warn', 'top 92%');

    // 04h locations: pin plus a horizontal glide (wide and tall screens); the heading, the names and the parallax read the glide through containerAnimation
    if (pinned) {
      const tr = $('#ht'), dist = () => Math.max(0, tr.scrollWidth - innerWidth);
      const mv = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#hv', start: () => 'top top+=' + navH(), end: () => '+=' + dist() * 1.15, pin: true, scrub: .7, invalidateOnRefresh: true, onUpdate: s => $('#hp').style.setProperty('--p', s.progress) } });
      rise('h-loc', '#hv', 'top 80%');
      ['h-l1', 'h-l2', 'h-l3', 'h-l4'].forEach(id => rise(id, '#' + id, 'left 88%', { containerAnimation: mv }));
      $$('.loc .fg').forEach(f => {
        const cfg = { containerAnimation: mv };
        scrub($('img', f), { xPercent: -7 }, { xPercent: 7 }, f, 'left right', 'right left', cfg);
        scrub(f, { y: 40 }, { y: -40 }, f, 'left right', 'right left', cfg);
      });
      $$('.loc .pl-n').forEach(n => scrub(n, { x: 60 }, { x: -60 }, n, 'left right', 'right left', { containerAnimation: mv }));
    } else {
      ['h-loc', 'h-l1', 'h-l2', 'h-l3', 'h-l4'].forEach(id => rise(id, '#' + id, 'top 88%'));
    }

    // 04b who owns what
    rise('h-own', '#h-own', 'top 85%');
    gsap.set('#oph', { clipPath: 'inset(0 100% 0 0)' });
    gsap.to('#oph', { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: '#oph', start: 'top 88%', toggleActions: 'play none none reverse' } });
    gsap.timeline({ scrollTrigger: { trigger: '#br', start: 'top 92%', toggleActions: 'play none none reverse' } })
      .fromTo('.br .v0', { scaleY: 0 }, { scaleY: 1, duration: .4, ease: 'power2.out' })
      .fromTo('.br .hb', { scaleX: 0 }, { scaleX: 1, duration: .6, ease: 'power2.inOut' })
      .fromTo('.br .d1, .br .d2', { scaleY: 0 }, { scaleY: 1, duration: .4, ease: 'power2.out' })
      .fromTo('.oc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, stagger: .12, ease: 'power3.out' }, '-=.2');
    gsap.fromTo('#sepr .rl', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#sepr', start: 'top 92%', toggleActions: 'play none none reverse' } });
    reveal('#sepr h3, #sepr p', { opacity: 0, y: 20 }, '#sepr', 'top 90%', { duration: .8, stagger: .1 });

    // 04c if you move or leave
    rise('h-lv', '#h-lv', 'top 85%');
    gsap.set('#lph', { clipPath: 'inset(0 100% 0 0)' });
    gsap.to('#lph', { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: '#lph', start: 'top 88%', toggleActions: 'play none none reverse' } });
    gsap.fromTo('#path .pl2', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '#path', start: 'top 88%', toggleActions: 'play none none reverse' } });
    reveal('#lnote', { opacity: 0, y: 24 }, '#lnote', 'top 90%');

    // 05 invitation: the film opens from a window (as on Gia)
    playOncePer($('#ivid'), '#s5', 'top 60%', 'bottom top');
    scrub('.inv', { clipPath: 'inset(14% 22% 14% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, '.inv', 'top 85%', 'top 20%');
    rise('h-inv', '#h-inv');
    reveal('.inv .p, .inv .bs', { opacity: 0, y: 28 }, '.inv .p', 'top 90%', { stagger: .14 });

    ScrollTrigger.refresh();
    return () => {
      how.classList.remove('is-pinned');
      loc.classList.remove('is-hz');
      Object.values(parts).forEach(p => p.restore());
    };
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
