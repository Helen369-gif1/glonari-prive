// Private Consultation. Every finished layout lives in CSS; GSAP only plays towards it.
// Reduced motion or no GSAP: the finished hero, no splitting.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

// preselected interest: consultation.html?interest=reposition | residence | general
{
  const v = new URLSearchParams(location.search).get('interest');
  const r = v && $(`input[name="interest"][value="${CSS.escape(v)}"]`);
  if (r) r.checked = true;
}

// mock form: no server yet, nothing is sent (native validation still runs first)
$('#cform').addEventListener('submit', e => e.preventDefault());

window.addEventListener('load', () => {
  if (!window.gsap || !window.ScrollTrigger || RM) return;
  gsap.registerPlugin(ScrollTrigger);
  const h = $('#h-hero');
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
  gsap.set(lines.flat(), { yPercent: 115 });
  gsap.set('#hbg', { clipPath: 'inset(42% 0 42% 0)' });
  gsap.set('#hbg img', { scale: 1.2 });
  gsap.set('#hr', { autoAlpha: 0, y: 22 });
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('#hbg', { clipPath: 'inset(0% 0 0% 0)', duration: 1.6, ease: 'power2.inOut' }, 0)
    .to('#hbg img', { scale: 1, duration: 2.4 }, 0);
  lines.forEach((c, i) => tl.to(c, { yPercent: 0, duration: .9, stagger: .03 }, .7 + i * .18));
  tl.to('#hr', { autoAlpha: 1, y: 0, duration: .8 }, '-=.3');
  gsap.fromTo('#hbg img', { yPercent: 0 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
});
