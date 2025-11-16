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

  const status = document.createElement('p');
  status.textContent = 'Select a game to launch it…';
  status.style.marginTop = '1rem';

  games.forEach((game) => {
    const item = document.createElement('li');
    item.textContent = game;
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      console.log(`Launching: ${game}`);
      status.textContent = `Launching: ${game}`;
    });
    list.appendChild(item);
  });

  container.appendChild(list);
  container.appendChild(status);
  root.appendChild(container);
}
