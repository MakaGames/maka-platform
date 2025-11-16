import renderHouseInterior from './scenes/HouseInterior/index.js';
import renderBuildMode from './scenes/BuildMode/index.js';

const root = document.getElementById('root');

const appContainer = document.createElement('div');
appContainer.style.fontFamily = 'sans-serif';
appContainer.style.padding = '20px';
appContainer.style.maxWidth = '540px';
appContainer.style.margin = '0 auto';
appContainer.style.color = '#222';

const header = document.createElement('h1');
header.textContent = 'Maka House';
header.style.marginTop = '0';

const buttonRow = document.createElement('div');
buttonRow.style.display = 'flex';
buttonRow.style.gap = '8px';
buttonRow.style.marginBottom = '16px';

const content = document.createElement('div');
content.style.border = '1px solid #dcdcdc';
content.style.borderRadius = '8px';
content.style.padding = '24px';
content.style.minHeight = '200px';
content.style.backgroundColor = '#fff';

const scenes = {
  'Visit My House': renderHouseInterior,
  'Build Mode': renderBuildMode,
};

const buttons = Object.entries(scenes).map(([label, sceneRenderer]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.style.padding = '8px 16px';
  button.style.borderRadius = '4px';
  button.style.border = '1px solid #bbb';
  button.style.backgroundColor = '#f5f5f5';
  button.addEventListener('click', () => {
    renderScene(sceneRenderer);
    setActiveButton(button);
  });
  return button;
});

function setActiveButton(activeButton) {
  buttons.forEach((button) => {
    const isActive = button === activeButton;
    button.disabled = isActive;
    button.style.opacity = isActive ? '0.6' : '1';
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

renderScene(renderHouseInterior);
setActiveButton(buttons[0]);
