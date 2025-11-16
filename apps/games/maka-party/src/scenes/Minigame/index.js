export function createMinigameScene() {
  const container = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Minigame Scene';
  container.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'Minigame previews will appear here once they are ready.';
  container.appendChild(description);

  return container;
}
