export default function renderHouseInterior() {
  const container = document.createElement('div');

  const title = document.createElement('h2');
  title.textContent = 'House Interior';
  title.style.marginTop = '0';
  container.appendChild(title);

  const description = document.createElement('p');
  description.textContent = 'A cozy placeholder room layout. More customization coming soon!';
  container.appendChild(description);

  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(4, 60px)';
  grid.style.gap = '8px';
  grid.style.marginTop = '16px';

  for (let i = 0; i < 16; i += 1) {
    const tile = document.createElement('div');
    tile.style.width = '60px';
    tile.style.height = '60px';
    tile.style.borderRadius = '6px';
    tile.style.border = '1px solid #ccc';
    tile.style.background = i % 2 === 0 ? '#fdfdfd' : '#f1f1f1';
    tile.style.display = 'flex';
    tile.style.alignItems = 'center';
    tile.style.justifyContent = 'center';
    tile.style.fontSize = '12px';
    tile.textContent = `Tile ${i + 1}`;
    grid.appendChild(tile);
  }

  container.appendChild(grid);

  return container;
}
