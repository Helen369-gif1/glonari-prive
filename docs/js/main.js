const nav = document.querySelector('.nav');
const burger = nav.querySelector('.burger');
const bar = document.querySelector('.progress');

const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('is-solid', scrollY > 24);
  bar?.style.setProperty('--p', max > 0 ? scrollY / max : 0);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = open => {
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

addEventListener('keydown', e => {
  if (e.key === 'Escape') { setMenu(false); }
});

const here = location.pathname.split('/').pop() || 'index.html';
document.querySelector(`.menu a[href="${here}"], .private[href="${here}"]`)?.setAttribute('aria-current', 'page');

// footer invitation: heading letters rise out of a mask (none with reduced motion)
{
  const box = document.querySelector('.foot-cta');
  if (box && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    box.querySelectorAll('.fc-h').forEach(h => {
      h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
      h.querySelectorAll('.ln').forEach((ln, l) => {
        const words = ln.textContent.split(' ');
        ln.textContent = '';
        ln.setAttribute('aria-hidden', 'true');
        ln.style.setProperty('--l', l);
        let i = 0;
        words.forEach((wd, k) => {
          const w = document.createElement('span');
          w.className = 'fc-w';
          [...wd].forEach(ch => { const c = document.createElement('span'); c.className = 'fc-c'; c.style.setProperty('--i', i++); c.textContent = ch; w.appendChild(c); });
          ln.appendChild(w);
          if (k < words.length - 1) ln.appendChild(document.createTextNode(' '));
        });
      });
    });
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { box.classList.add('is-in'); o.disconnect(); } }), { threshold: .3 }).observe(box);
  } else if (box) box.classList.add('is-in');
}
