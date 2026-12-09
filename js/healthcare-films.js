const players = [...document.querySelectorAll('.hc-player')];

for (const player of players) {
  const video = player.querySelector('video');
  const button = player.querySelector('.hc-play');
  video.tabIndex = -1;
  video.controls = false;
  button.hidden = false;

  button.addEventListener('click', () => {
    video.tabIndex = 0;
    video.controls = true;
    button.hidden = true;
    video.focus({ preventScroll: true });
    // Native controls stay available if the browser needs another gesture.
    video.play().catch(() => {});
  });

  video.addEventListener('play', () => {
    button.hidden = true;
    video.tabIndex = 0;
    video.controls = true;
    for (const other of players) {
      if (other !== player) other.querySelector('video').pause();
    }
  });
}
