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
