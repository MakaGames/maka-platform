const furnitureItems = ['Furniture 1', 'Furniture 2', 'Furniture 3', 'Furniture 4'];

export default function renderBuildMode() {
  const container = document.createElement('div');

  const title = document.createElement('h2');
  title.textContent = 'Build Mode';
  title.style.marginTop = '0';
  container.appendChild(title);

  const description = document.createElement('p');
  description.textContent = 'Select furniture items to place inside your home. Click an item to log the action.';
  container.appendChild(description);

  const list = document.createElement('ul');
  list.style.listStyle = 'none';
  list.style.padding = '0';
  list.style.margin = '0';
  list.style.display = 'flex';
  list.style.flexDirection = 'column';
  list.style.gap = '8px';

  furnitureItems.forEach((item) => {
    const listItem = document.createElement('li');

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item;
    button.style.width = '100%';
    button.style.padding = '10px 12px';
    button.style.borderRadius = '6px';
    button.style.border = '1px solid #bbb';
    button.style.background = '#f9f9f9';
    button.style.cursor = 'pointer';
    button.addEventListener('click', () => {
      console.log(`Selected ${item}`);
    });

    listItem.appendChild(button);
    list.appendChild(listItem);
  });

  container.appendChild(list);

  return container;
}
