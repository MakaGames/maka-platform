import renderPlayScene from './scenes/Play/index.js';
import renderCreateScene from './scenes/Create/index.js';
import renderJoinCustomScene from './scenes/JoinCustom/index.js';

const root = document.getElementById('root');

const appContainer = document.createElement('div');
appContainer.style.fontFamily = 'sans-serif';
appContainer.style.padding = '20px';
appContainer.style.maxWidth = '480px';
appContainer.style.margin = '0 auto';

const header = document.createElement('h1');
header.textContent = 'Maka MMORPG';

const buttonRow = document.createElement('div');
buttonRow.style.display = 'flex';
buttonRow.style.gap = '8px';
buttonRow.style.marginBottom = '16px';

const content = document.createElement('div');
content.style.border = '1px solid #ccc';
content.style.borderRadius = '8px';
content.style.padding = '24px';
content.style.minHeight = '120px';

const scenes = {
  Play: renderPlayScene,
  Create: renderCreateScene,
  'Join Custom': renderJoinCustomScene,
};

const buttons = Object.entries(scenes).map(([label, sceneRenderer]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', () => {
    renderScene(sceneRenderer);
    setActiveButton(button);
  });
  return button;
});

function setActiveButton(activeButton) {
  buttons.forEach((button) => {
    button.disabled = button === activeButton;
  });
}

function renderScene(sceneRenderer) {
  content.innerHTML = '';
  const scene = sceneRenderer();
  content.appendChild(scene);
}

buttons.forEach((button) => buttonRow.appendChild(button));

appContainer.appendChild(header);
appContainer.appendChild(buttonRow);
appContainer.appendChild(content);

root.appendChild(appContainer);

// Render initial scene
renderScene(renderPlayScene);
setActiveButton(buttons[0]);
