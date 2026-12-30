'use strict';

const poster = document.querySelector('#poster');
const flip = document.querySelector('#flip');
const moods = ['happy', 'mad', 'sad'];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let mood = 0;
let bounce;
motion.addEventListener('change', () => { if (motion.matches) bounce?.cancel(); });
flip.hidden = false;
flip.addEventListener('click', () => {
  mood = (mood + 1) % moods.length;
  poster.dataset.mood = moods[mood];
  document.querySelector('#mood-label').textContent = `0${mood + 1} / ${moods[mood].toUpperCase()}`;
  document.querySelector('#mood-status').textContent = `Mood: ${moods[mood]}.`;
  bounce?.cancel();
  if (!motion.matches) {
    bounce = poster.querySelector('.face').animate([
      { transform: 'rotate(0)' }, { transform: 'rotate(8deg) scale(.93)' },
      { transform: 'rotate(-5deg)' }, { transform: 'rotate(0)' }
    ], { duration: 260, easing: 'ease-out' });
  }
});

const stamps = { joy: ['tiny joy', '✷'], love: ['big love', '♥'], oops: ['oops!', '✦'] };
const inks = { cherry: '#a81842', plum: '#58358b', leaf: '#2d6b49' };
const form = document.querySelector('#controls');
const card = document.querySelector('#card');
const cardStatus = document.querySelector('#card-status');
form.hidden = false;
document.querySelector('#booth-guide').textContent = 'Pick a stamp and ink, then take your tiny postcard with you.';
form.addEventListener('submit', event => event.preventDefault());
function updateCard() {
  const [stamp, symbol] = stamps[form.elements.stamp.value];
  const ink = form.elements.ink.value;
  document.querySelector('#stamp-text').textContent = stamp;
  document.querySelector('#stamp-symbol').textContent = symbol;
  document.querySelector('#ink').setAttribute('color', inks[ink]);
  card.setAttribute('aria-label', `Postcard: ${stamp}, ${ink} ink`);
}
form.addEventListener('change', updateCard);
window.addEventListener('pageshow', updateCard);

document.querySelector('#save').addEventListener('click', () => {
  const exportCard = card.cloneNode(true);
  exportCard.setAttribute('width', '960');
  exportCard.setAttribute('height', '600');
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(exportCard)], { type: 'image/svg+xml;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `happymad-${form.elements.stamp.value}-${form.elements.ink.value}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  cardStatus.textContent = 'Postcard download started.';
});
