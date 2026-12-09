const sequence = document.getElementById('process-sequence');
const controls = document.querySelector('.animation-process .process-controls');
const previous = controls.querySelector('[data-step-back]');
const next = controls.querySelector('[data-step-next]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateControls() {
  const end = sequence.scrollWidth - sequence.clientWidth;
  controls.hidden = end < 2;
  previous.disabled = sequence.scrollLeft < 2;
  next.disabled = sequence.scrollLeft >= end - 2;
}

function advance(direction) {
  const origin = sequence.getBoundingClientRect().left;
  const positions = Array.from(sequence.children, step => step.getBoundingClientRect().left - origin);
  const distance = direction > 0
    ? positions.find(left => left > 2)
    : positions.reverse().find(left => left < -2);
  if (distance !== undefined) {
    sequence.scrollBy({ left: distance, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
}

previous.addEventListener('click', () => advance(-1));
next.addEventListener('click', () => advance(1));
sequence.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(sequence);
updateControls();

const scenes = sequence.querySelectorAll('.process-scene');
function syncMotion() {
  scenes.forEach(scene => {
    scene.disabled = reduced.matches;
    scene.classList.remove('is-playing');
  });
}
reduced.addEventListener('change', syncMotion);
syncMotion();

scenes.forEach(scene => {
  const play = () => {
    if (reduced.matches) return;
    if (scene.classList.contains('is-playing')) {
      scene.classList.remove('is-playing');
      // Commit the reset so a second tap can replay the same CSS keyframes.
      void scene.offsetWidth;
    }
    scene.classList.add('is-playing');
  };
  scene.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') play();
  });
  scene.addEventListener('focus', () => {
    if (scene.matches(':focus-visible')) play();
  });
  scene.addEventListener('click', play);
});
