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
