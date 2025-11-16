import { renderCharacterSelect } from './character/CharacterSelect.js';
import { renderGameSelect } from './games/GameSelect.js';

const routes = {
  '#/character': renderCharacterSelect,
  '#/games': renderGameSelect,
};

function renderRoute() {
  const root = document.getElementById('root');

  if (!root) {
    return;
  }

  const hash = window.location.hash || '#/character';
  const renderer = routes[hash] || renderCharacterSelect;

  root.innerHTML = '';
  renderer(root);
}

window.addEventListener('hashchange', renderRoute);

renderRoute();
