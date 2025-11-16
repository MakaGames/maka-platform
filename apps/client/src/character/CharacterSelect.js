export function renderCharacterSelect(root) {
  const container = document.createElement('div');
  const heading = document.createElement('h1');
  heading.textContent = 'Character Select (placeholder)';

  container.appendChild(heading);
  root.appendChild(container);
}
