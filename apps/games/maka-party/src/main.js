import { createLobbyScene } from './scenes/Lobby/index.js';
import { createBoardScene } from './scenes/Board/index.js';
import { createMinigameScene } from './scenes/Minigame/index.js';

const root = document.getElementById('root');

const appContainer = document.createElement('div');
appContainer.style.fontFamily = 'sans-serif';
appContainer.style.padding = '20px';
appContainer.style.maxWidth = '480px';
appContainer.style.margin = '0 auto';

const header = document.createElement('h1');
header.textContent = 'Maka Party';

const buttonRow = document.createElement('div');
buttonRow.style.display = 'flex';
buttonRow.style.gap = '8px';
buttonRow.style.marginBottom = '16px';

const sceneContainer = document.createElement('div');
sceneContainer.style.border = '1px solid #ccc';
sceneContainer.style.borderRadius = '8px';
sceneContainer.style.padding = '24px';
sceneContainer.style.minHeight = '140px';

appContainer.appendChild(header);
appContainer.appendChild(buttonRow);
appContainer.appendChild(sceneContainer);
root.appendChild(appContainer);

const buttons = [];

function addNavButton(label, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', () => {
    handler();
    setActiveButton(button);
  });
  buttonRow.appendChild(button);
  buttons.push(button);
}

function setActiveButton(activeButton) {
  buttons.forEach((button) => {
    button.disabled = button === activeButton;
  });
}

function showScene(element) {
  sceneContainer.innerHTML = '';
  sceneContainer.appendChild(element);
}

function showLobby() {
  showScene(
    createLobbyScene({
      onBoard: () => showScene(createBoardScene()),
      onMinigame: () => showScene(createMinigameScene()),
    }),
  );
}

function showMessage(text) {
  sceneContainer.textContent = text;
}

addNavButton('Play', showLobby);
addNavButton('Create', () => showMessage('Create mode is coming soon.'));
addNavButton('Join Custom', () => showMessage('Join Custom is coming soon.'));

showMessage('Select Play to open the Lobby scene.');
