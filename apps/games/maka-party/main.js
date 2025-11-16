import { createLobbyScene } from './src/scenes/Lobby/index.js';
import { createBoardScene } from './src/scenes/Board/index.js';
import { createMinigameScene } from './src/scenes/Minigame/index.js';

const appRoot = document.getElementById('app');

const heading = document.createElement('h1');
heading.textContent = 'Maka Party';
heading.style.marginTop = '0';
appRoot.appendChild(heading);

const intro = document.createElement('p');
intro.textContent = 'Choose a mode to jump into an early Maka Party shell.';
appRoot.appendChild(intro);

const buttonRow = document.createElement('div');
buttonRow.style.display = 'flex';
buttonRow.style.gap = '12px';
buttonRow.style.marginBottom = '24px';
appRoot.appendChild(buttonRow);

const primaryButton = (label) => {
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.style.padding = '12px 18px';
  btn.style.borderRadius = '999px';
  btn.style.border = 'none';
  btn.style.fontSize = '1rem';
  btn.style.cursor = 'pointer';
  btn.style.background = '#5f43ff';
  btn.style.color = 'white';
  btn.style.boxShadow = '0 6px 14px rgba(95, 67, 255, 0.35)';
  btn.style.transition = 'transform 0.15s ease, opacity 0.15s ease';
  btn.addEventListener('mouseover', () => (btn.style.transform = 'translateY(-2px) scale(1.01)'));
  btn.addEventListener('mouseout', () => (btn.style.transform = ''));
  return btn;
};

const secondaryButton = (label) => {
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.style.padding = '12px 18px';
  btn.style.borderRadius = '999px';
  btn.style.border = '1px solid #d7d3ff';
  btn.style.background = '#fff';
  btn.style.fontSize = '1rem';
  btn.style.cursor = 'pointer';
  btn.style.color = '#1c1340';
  btn.style.transition = 'transform 0.15s ease, opacity 0.15s ease';
  btn.addEventListener('mouseover', () => (btn.style.transform = 'translateY(-2px) scale(1.01)'));
  btn.addEventListener('mouseout', () => (btn.style.transform = ''));
  return btn;
};

const playButton = primaryButton('Play');
const createButton = secondaryButton('Create');
const joinButton = secondaryButton('Join Custom');

buttonRow.appendChild(playButton);
buttonRow.appendChild(createButton);
buttonRow.appendChild(joinButton);

const sceneContainer = document.createElement('section');
sceneContainer.style.minHeight = '200px';
sceneContainer.style.padding = '24px';
sceneContainer.style.borderRadius = '12px';
sceneContainer.style.background = '#f5f3ff';
sceneContainer.style.border = '1px solid #e0dcff';
sceneContainer.style.boxSizing = 'border-box';
appRoot.appendChild(sceneContainer);

const showScene = (element) => {
  sceneContainer.innerHTML = '';
  sceneContainer.appendChild(element);
};

const showBoard = () => {
  showScene(createBoardScene());
};

const showMinigame = () => {
  showScene(createMinigameScene());
};

const showLobby = () => {
  showScene(
    createLobbyScene({
      onBoard: showBoard,
      onMinigame: showMinigame,
    }),
  );
};

playButton.addEventListener('click', showLobby);
createButton.addEventListener('click', () => {
  sceneContainer.innerHTML = '<p>Custom game creation is coming soon.</p>';
});
joinButton.addEventListener('click', () => {
  sceneContainer.innerHTML = '<p>Joining custom games is coming soon.</p>';
});

sceneContainer.innerHTML = '<p>Tap Play to preview the Lobby scene.</p>';
