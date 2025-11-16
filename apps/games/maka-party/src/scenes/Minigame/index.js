export const createMinigameScene = () => {
  const wrapper = document.createElement('div');

  const heading = document.createElement('h2');
  heading.textContent = 'Minigame Scene';
  heading.style.marginTop = '0';
  wrapper.appendChild(heading);

  const description = document.createElement('p');
  description.textContent = 'Fast-paced Maka Party minigames will live here soon.';
  wrapper.appendChild(description);

  return wrapper;
};
