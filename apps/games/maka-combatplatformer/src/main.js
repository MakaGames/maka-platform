import { renderPlayScene } from './scenes/Play/index.js';
import { renderCreateScene } from './scenes/Create/index.js';
import { renderJoinCustomScene } from './scenes/JoinCustom/index.js';

const sceneRoot = document.getElementById('scene-root');
const buttons = document.querySelectorAll('[data-scene]');

const sceneHandlers = {
  play: renderPlayScene,
  create: renderCreateScene,
  'join-custom': renderJoinCustomScene,
};

function setActiveButton(activeButton) {
  buttons.forEach((button) => {
    button.classList.toggle('is-active', button === activeButton);
  });
}

function renderScene(sceneKey, button) {
  const handler = sceneHandlers[sceneKey];

  if (!handler) {
    sceneRoot.textContent = 'Scene not available.';
    setActiveButton(null);
    return;
  }

  handler(sceneRoot);
  setActiveButton(button);
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const sceneKey = button.getAttribute('data-scene');
    renderScene(sceneKey, button);
  });
});

sceneRoot.textContent = 'Select a mode to begin.';
