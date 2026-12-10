// Video only on landscape screens and when motion is welcome; otherwise the photo stays.
const video = document.querySelector('.hero-media video');
const toggle = document.querySelector('.hero-pause');
const allowed = matchMedia('(min-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)');
let paused = false;

const update = () => {
  if (allowed.matches) {
    if (!video.src) video.src = video.dataset.src;
    if (!paused) video.play().catch(() => {});
  } else {
    video.pause();
    video.classList.remove('is-playing');
    toggle.hidden = true;
  }
};
video.addEventListener('playing', () => { video.classList.add('is-playing'); toggle.hidden = false; });
toggle.addEventListener('click', () => {
  paused = !paused;
  paused ? video.pause() : video.play();
  toggle.textContent = paused ? 'Play' : 'Pause';
});
allowed.addEventListener('change', update);
update();
