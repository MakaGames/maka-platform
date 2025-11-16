export const createLobbyScene = ({ onBoard, onMinigame }) => {
  const wrapper = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Lobby Scene';
  heading.style.marginTop = '0';
  wrapper.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'Choose your next destination while we flesh out Maka Party.';
  wrapper.appendChild(description);

  const actions = document.createElement('div');
  actions.style.display = 'flex';
  actions.style.gap = '12px';
  actions.style.marginTop = '16px';
  wrapper.appendChild(actions);

  const boardButton = document.createElement('button');
  boardButton.textContent = 'Go to Board';
  boardButton.style.padding = '10px 16px';
  boardButton.style.borderRadius = '8px';
  boardButton.style.border = 'none';
  boardButton.style.cursor = 'pointer';
  boardButton.style.background = '#5f43ff';
  boardButton.style.color = '#fff';
  boardButton.addEventListener('click', () => onBoard?.());
  actions.appendChild(boardButton);

  const minigameButton = document.createElement('button');
  minigameButton.textContent = 'Go to Minigame';
  minigameButton.style.padding = '10px 16px';
  minigameButton.style.borderRadius = '8px';
  minigameButton.style.border = '1px solid #d7d3ff';
  minigameButton.style.cursor = 'pointer';
  minigameButton.style.background = '#fff';
  minigameButton.style.color = '#1c1340';
  minigameButton.addEventListener('click', () => onMinigame?.());
  actions.appendChild(minigameButton);

  return wrapper;
};
