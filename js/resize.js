const desktop = document.querySelector("#desktop"); // or document
const MIN_WIDTH = 450;
const MIN_HEIGHT = 300;

desktop.addEventListener("mousedown", (e) => {
  const handle = e.target.closest(".resize-handle");
  if (!handle || e.button !== 0) return;

const win = handle.closest(".window");
if (!win) return;

if (e.button !== 0) return;
console.log("Resize handle mousedown detected");

e.preventDefault();
e.stopPropagation(); // Prevents dragging or focusing conflicts

const dir = handle.dataset.dir;

// 1. Snapshot starting state
const startX = e.clientX;
const startY = e.clientY;
const rect = win.getBoundingClientRect();
const startWidth = rect.width;
const startHeight = rect.height;
const startLeft = win.offsetLeft;
const startTop = win.offsetTop;

// Prevent accidental text selection while dragging
document.body.style.userSelect = "none";

// 2. Calculate new size & position on mousemove
const onMouseMove = (moveEvent) => {
const dx = moveEvent.clientX - startX;
const dy = moveEvent.clientY - startY;

let newWidth = startWidth;
let newHeight = startHeight;
let newLeft = startLeft;
let newTop = startTop;

// Horizontal axis
if (dir.includes("e")) {
    newWidth = Math.max(MIN_WIDTH, startWidth + dx);
} else if (dir.includes("w")) {
    const proposedWidth = startWidth - dx;
    if (proposedWidth >= MIN_WIDTH) {
    newWidth = proposedWidth;
    newLeft = startLeft + dx;
    } else {
    // Clamp left so the right edge stays anchored
    newWidth = MIN_WIDTH;
    newLeft = startLeft + (startWidth - MIN_WIDTH);
    }
}

// Vertical axis
if (dir.includes("s")) {
    newHeight = Math.max(MIN_HEIGHT, startHeight + dy);
} else if (dir.includes("n")) {
    const proposedHeight = startHeight - dy;
    if (proposedHeight >= MIN_HEIGHT) {
    newHeight = proposedHeight;
    newTop = startTop + dy;
    } else {
    // Clamp top so the bottom edge stays anchored
    newHeight = MIN_HEIGHT;
    newTop = startTop + (startHeight - MIN_HEIGHT);
    }
}

// Apply updated styles
win.style.width = `${newWidth}px`;
win.style.height = `${newHeight}px`;
win.style.left = `${newLeft}px`;
win.style.top = `${newTop}px`;
};

// 3. Clean up listeners on mouseup
const onMouseUp = () => {
document.body.style.userSelect = "";
window.removeEventListener("mousemove", onMouseMove);
window.removeEventListener("mouseup", onMouseUp);
};

window.addEventListener("mousemove", onMouseMove);
window.addEventListener("mouseup", onMouseUp);
});