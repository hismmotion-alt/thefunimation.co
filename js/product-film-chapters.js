const feature = document.getElementById('scouter-film');
const film = feature.querySelector('video');
const playButton = feature.querySelector('.hc-play');
let pendingStart = null;

film.addEventListener('loadedmetadata', () => {
  if (pendingStart !== null) {
    film.currentTime = pendingStart;
    pendingStart = null;
  }
});

for (const link of feature.querySelectorAll('[data-film-time]')) {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const seconds = Number(link.dataset.filmTime);
    if (film.readyState === 0) pendingStart = seconds;
    else film.currentTime = seconds;

    if (!playButton.hidden) {
      playButton.click();
    } else {
      film.focus({ preventScroll: true });
      film.play().catch(() => {});
    }
  });
}
