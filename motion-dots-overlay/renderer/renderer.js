const DOT_COUNT = 50;
const STORAGE_KEY = "dotsEnabled";

const dotsContainer = document.getElementById("dots-container");
const dotsBar = document.getElementById("motion-dots-bar");
const toggleButton = document.getElementById("toggle-overlay");

function createDots() {
  if (!dotsContainer) {
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < DOT_COUNT; i += 1) {
    const dot = document.createElement("div");
    dot.className = "dot";
    fragment.appendChild(dot);
  }
  dotsContainer.innerHTML = "";
  dotsContainer.appendChild(fragment);
}

function moveDots(offset) {
  if (!dotsContainer) {
    return;
  }

  const numericOffset = Number(offset) || 0;
  dotsContainer.style.transform = `translateX(${numericOffset}px)`;
}

function updateDotsPosition(offset) {
  moveDots(offset);
}

function applyOverlayState(enabled) {
  if (!dotsBar || !toggleButton) {
    return;
  }

  const isEnabled = Boolean(enabled);
  dotsBar.style.display = isEnabled ? "flex" : "none";
  toggleButton.textContent = isEnabled ? "On" : "Off";
  localStorage.setItem(STORAGE_KEY, JSON.stringify(isEnabled));

  if (window.overlayApi?.setMotionEnabled) {
    window.overlayApi.setMotionEnabled(isEnabled).catch(() => {});
  }
}

function readInitialState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return true;
  }

  try {
    return Boolean(JSON.parse(saved));
  } catch {
    return true;
  }
}

window.moveDots = moveDots;
window.updateDotsPosition = updateDotsPosition;

createDots();
applyOverlayState(readInitialState());

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    const currentlyEnabled = dotsBar?.style.display !== "none";
    applyOverlayState(!currentlyEnabled);
  });
}
