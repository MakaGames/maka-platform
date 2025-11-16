const games = [
  'Maka MOBA',
  'Maka MMORPG',
  'Maka Combat Platformer',
  'Maka Party',
  'Maka House',
];

export function renderGameSelect(root) {
  const container = document.createElement('div');

  const heading = document.createElement('h1');
  heading.textContent = 'Game Select';
  container.appendChild(heading);

  const list = document.createElement('ul');

  games.forEach((game) => {
    const item = document.createElement('li');
    item.textContent = game;
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      console.log(`Launching: ${game}`);
    });
    list.appendChild(item);
  });

  container.appendChild(list);
  root.appendChild(container);
}
