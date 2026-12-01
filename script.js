// ---------- Import Data button ----------
const fileInput = document.getElementById('fileInput');

document.getElementById('importBtn').addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  // For now this only shows the chosen file's name. Add data loading here later.
  const file = fileInput.files[0];
  document.getElementById('fileName').textContent = file ? file.name : '';
});

// ---------- Camera View dropdown ----------
const viewBtn = document.getElementById('viewBtn');
const viewMenu = document.getElementById('viewMenu');
const viewer = document.getElementById('viewer');

function setMenu(open) {
  viewMenu.hidden = !open;
  viewBtn.setAttribute('aria-expanded', open);
  viewBtn.textContent = open ? 'Camera View ▴' : 'Camera View ▾';
}

viewBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  setMenu(viewMenu.hidden);
});

// Clicking anywhere else closes the menu
document.addEventListener('click', () => setMenu(false));

viewMenu.querySelectorAll('button').forEach((tab) => {
  tab.addEventListener('click', () => {
    viewer.className = tab.dataset.view;
    document.getElementById('viewLabel').textContent = 'View: ' + tab.textContent;
    viewMenu.querySelector('.active').classList.remove('active');
    tab.classList.add('active');
  });
});

// ---------- Turning the 3D model side to side ----------
const model = document.getElementById('model');
let angle = 30;
let lastX = null;

function turn(amount) {
  angle += amount;
  model.style.transform = `rotateX(-20deg) rotateY(${angle}deg)`;
}

viewer.addEventListener('pointerdown', (e) => {
  lastX = e.clientX;
  viewer.setPointerCapture(e.pointerId);
});

viewer.addEventListener('pointermove', (e) => {
  if (lastX === null) return;
  turn((e.clientX - lastX) * 0.5);
  lastX = e.clientX;
});

viewer.addEventListener('pointerup', () => (lastX = null));
viewer.addEventListener('pointercancel', () => (lastX = null));

viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') turn(-10);
  if (e.key === 'ArrowRight') turn(10);
});
