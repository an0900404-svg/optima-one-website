const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  if (event.target !== menu && !nav.contains(event.target)) toggleMenu(false);
});
window.matchMedia('(max-width: 740px)').addEventListener('change', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const cards = document.querySelector('.cards');
if (cards) {
  const [prev, next] = document.querySelectorAll('.controls button');
  function updateControls() {
    prev.disabled = cards.scrollLeft < 1;
    next.disabled = cards.scrollLeft + cards.clientWidth >= cards.scrollWidth - 1;
  }
  function move(direction) {
    const step = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
    cards.scrollBy({left: direction * step});
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  cards.addEventListener('scroll', updateControls);
  new ResizeObserver(updateControls).observe(cards);
  updateControls();
}
