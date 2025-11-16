export function createBoardScene() {
  const container = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Board Scene';
  container.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'This is a placeholder for the Maka Party board experience.';
  container.appendChild(description);

  return container;
}
