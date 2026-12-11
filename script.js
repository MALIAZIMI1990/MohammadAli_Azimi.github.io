const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-nav');
const mobile = window.matchMedia('(max-width: 820px)');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function updateNavigation() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

document.documentElement.classList.add('js');
updateNavigation();
mobile.addEventListener('change', updateNavigation);

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
navigation.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
