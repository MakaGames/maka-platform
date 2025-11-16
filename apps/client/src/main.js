import { renderCharacterSelect } from './character/CharacterSelect.js';
import { renderGameSelect } from './games/GameSelect.js';

const routes = {
  '#/character': renderCharacterSelect,
  '#/games': renderGameSelect,
};

function renderNavigation(root) {
  const nav = document.createElement('nav');
  nav.style.display = 'flex';
  nav.style.gap = '1rem';
  nav.style.marginBottom = '1rem';

  const characterLink = document.createElement('a');
  characterLink.href = '#/character';
  characterLink.textContent = 'Character Select';

  const gamesLink = document.createElement('a');
  gamesLink.href = '#/games';
  gamesLink.textContent = 'Game Select';

  nav.appendChild(characterLink);
  nav.appendChild(gamesLink);

  root.appendChild(nav);
}

function renderRoute() {
  const root = document.getElementById('root');

  if (!root) {
    return;
  }

  if (!window.location.hash) {
    window.location.hash = '#/character';
  }

  const hash = window.location.hash;
  const renderer = routes[hash] || renderCharacterSelect;

  root.innerHTML = '';
  renderNavigation(root);

  const pageContainer = document.createElement('div');
  root.appendChild(pageContainer);

  renderer(pageContainer);
}

window.addEventListener('hashchange', renderRoute);

renderRoute();
