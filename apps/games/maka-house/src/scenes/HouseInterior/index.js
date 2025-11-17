import portalDemoData from '../../game/portals/PortalDemoData.js';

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

  const portalsTitle = document.createElement('h3');
  portalsTitle.textContent = 'Portals';
  portalsTitle.style.marginBottom = '8px';
  container.appendChild(portalsTitle);

  const portalsContainer = document.createElement('div');
  portalsContainer.style.display = 'flex';
  portalsContainer.style.gap = '12px';
  portalsContainer.style.flexWrap = 'wrap';

  portalDemoData.forEach((portal) => {
    const portalCard = document.createElement('div');
    portalCard.style.width = '140px';
    portalCard.style.height = '120px';
    portalCard.style.borderRadius = '12px';
    portalCard.style.border = '2px solid #8c8c8c';
    portalCard.style.background = '#fff';
    portalCard.style.display = 'flex';
    portalCard.style.flexDirection = 'column';
    portalCard.style.alignItems = 'center';
    portalCard.style.justifyContent = 'center';
    portalCard.style.gap = '6px';
    portalCard.style.cursor = 'pointer';
    portalCard.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)';

    const art = document.createElement('div');
    art.style.fontSize = '28px';
    art.textContent = portal.art || '🌀';
    portalCard.appendChild(art);

    const label = document.createElement('div');
    label.style.fontWeight = '600';
    label.style.textAlign = 'center';
    label.textContent = portal.label;
    portalCard.appendChild(label);

    portalCard.addEventListener('click', () => {
      console.log(`Would launch ${portal.id}`);
    });

    portalsContainer.appendChild(portalCard);
  });

  container.appendChild(portalsContainer);

  return container;
}
