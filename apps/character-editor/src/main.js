import BodyEditor from './ui/BodyEditor/index.js';
import OutfitEditor from './ui/OutfitEditor/index.js';
import AnimationEditor from './ui/AnimationEditor/index.js';

const app = document.querySelector('#app');

const styles = document.createElement('style');
styles.textContent = `
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background-color: #10121a;
    color: #f5f5f5;
  }

  #app {
    min-height: 100vh;
    padding: 32px;
  }

  .character-editor {
    display: flex;
    gap: 24px;
  }

  .character-list,
  .editor-panel {
    background: #1a1d2b;
    border: 1px solid #2a2e42;
    border-radius: 12px;
    padding: 24px;
  }

  .character-list {
    width: 260px;
  }

  .editor-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
  }

  .tab-button {
    flex: 1;
    padding: 12px;
    text-align: center;
    border: 1px solid #2a2e42;
    border-radius: 8px;
    background: #131627;
    color: #d4d7f5;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .tab-button.active {
    background: #3b82f6;
    color: #fff;
    border-color: #3b82f6;
  }

  .editor-content {
    flex: 1;
    background: #10121a;
    border-radius: 8px;
    padding: 24px;
  }
`;
document.head.appendChild(styles);

const container = document.createElement('div');
container.className = 'character-editor';

const listPanel = document.createElement('div');
listPanel.className = 'character-list';
listPanel.innerHTML = `
  <h2>Character List</h2>
  <p>Character List (placeholder)</p>
`;

const editorPanel = document.createElement('div');
editorPanel.className = 'editor-panel';

const header = document.createElement('div');
header.innerHTML = '<h2>Character Editor</h2>';

const tabs = document.createElement('div');
tabs.className = 'tabs';

const editors = {
  body: BodyEditor,
  outfit: OutfitEditor,
  animations: AnimationEditor,
};

const tabButtons = [
  { id: 'body', label: 'Body' },
  { id: 'outfit', label: 'Outfit' },
  { id: 'animations', label: 'Animations' },
].map((tabInfo, index) => {
  const button = document.createElement('button');
  button.className = 'tab-button' + (index === 0 ? ' active' : '');
  button.textContent = tabInfo.label;
  button.dataset.tab = tabInfo.id;
  tabs.appendChild(button);
  return button;
});

const content = document.createElement('div');
content.className = 'editor-content';

function renderEditor(tabId) {
  content.innerHTML = '';
  const editor = editors[tabId];
  if (editor) {
    content.appendChild(editor());
  }
}

function setActiveTab(tabId) {
  tabButtons.forEach((button) => {
    if (button.dataset.tab === tabId) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
  renderEditor(tabId);
}

tabs.addEventListener('click', (event) => {
  if (event.target.matches('.tab-button')) {
    setActiveTab(event.target.dataset.tab);
  }
});

editorPanel.append(header, tabs, content);
container.append(listPanel, editorPanel);
app.appendChild(container);

setActiveTab('body');
