export const createBoardScene = () => {
  const wrapper = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Board Scene';
  heading.style.marginTop = '0';
  wrapper.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'This is a placeholder for Maka Party board gameplay.';
  wrapper.appendChild(description);

  return wrapper;
};
