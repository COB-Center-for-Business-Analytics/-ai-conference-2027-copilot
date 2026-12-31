const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const mobileNavigation = window.matchMedia('(max-width: 760px)');

document.documentElement.classList.add('js');

function resetNavigation() {
  navigation.hidden = mobileNavigation.matches;
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.hidden = expanded;
});

navigation.addEventListener('click', (event) => {
  if (mobileNavigation.matches && event.target.closest('a')) resetNavigation();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileNavigation.matches && !navigation.hidden) {
    resetNavigation();
    menuButton.focus();
  }
});

mobileNavigation.addEventListener('change', resetNavigation);
resetNavigation();
