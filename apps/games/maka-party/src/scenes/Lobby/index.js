export function createLobbyScene({ onBoard, onMinigame }) {
  const container = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Lobby Scene';
  container.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'Choose what to preview next while we build out Maka Party.';
  container.appendChild(description);

  const actionRow = document.createElement('div');
  actionRow.style.display = 'flex';
  actionRow.style.gap = '8px';
  actionRow.style.marginTop = '12px';

  const boardButton = document.createElement('button');
  boardButton.type = 'button';
  boardButton.textContent = 'Go to Board';
  boardButton.addEventListener('click', () => onBoard?.());

  const minigameButton = document.createElement('button');
  minigameButton.type = 'button';
  minigameButton.textContent = 'Go to Minigame';
  minigameButton.addEventListener('click', () => onMinigame?.());

  actionRow.appendChild(boardButton);
  actionRow.appendChild(minigameButton);
  container.appendChild(actionRow);

  return container;
}
