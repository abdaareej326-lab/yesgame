const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const buttonArea = document.getElementById('buttonArea');

let yesScale = 1;
const maxYesScale = 2.8;
const scaleIncrement = 0.2;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function moveNoButton() {
  const areaRect = buttonArea.getBoundingClientRect();
  const noRect = noButton.getBoundingClientRect();

  const maxLeft = Math.max(0, areaRect.width - noRect.width);
  const maxTop = Math.max(0, areaRect.height - noRect.height);

  const randomLeft = Math.random() * maxLeft;
  const randomTop = Math.random() * maxTop;

  noButton.style.left = `${clamp(randomLeft, 0, maxLeft)}px`;
  noButton.style.top = `${clamp(randomTop, 0, maxTop)}px`;
}

function growYesButton() {
  yesScale = Math.min(maxYesScale, yesScale + scaleIncrement);
  yesButton.style.transform = `scale(${yesScale})`;
  yesButton.setAttribute('aria-label', `Yes button size ${Math.round(yesScale * 100)} percent`);
}

function noAttempt(event) {
  event.preventDefault();
  moveNoButton();
  growYesButton();
}

function onYesClick() {
  if (yesScale >= maxYesScale) {
    window.location.href = 'success.html';
    return;
  }

  yesScale = Math.min(maxYesScale, yesScale + scaleIncrement / 2);
  yesButton.style.transform = `scale(${yesScale})`;
}

noButton.addEventListener('mouseenter', noAttempt);
noButton.addEventListener('click', noAttempt);
noButton.addEventListener('touchstart', noAttempt, { passive: false });

yesButton.addEventListener('click', onYesClick);

window.addEventListener('resize', moveNoButton);
window.addEventListener('load', moveNoButton);
