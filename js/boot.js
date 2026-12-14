function getNewRandomDuration(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const randomDuration = getNewRandomDuration(1500, 2500);

const textEleArr = [
  "Loading modules...",
  "Initializing system...",
  "Starting services...",
  "Checking dependencies...",
  "Configuring settings...",
  "Establishing connections...",
  "Verifying integrity...",
  "Optimizing performance...",
  "Finalizing setup..."
];

let textUl = document.getElementById("boot-overlay-text");
textUl.appendChild(document.createElement("li"));
textUl.getElementsByTagName("li")[0].textContent = "Booting up...";

async function updateText() {
  let dotCount = 0;
  const textUl = document.getElementById("boot-overlay-text");
  const liElements = textUl.getElementsByTagName("li");

  const markComplete = (li) => {
    if (!li) return;
    li.textContent =
      li.textContent.replace(/\.*$/, "") + "\u00A0".repeat(10) + "OK";
  };

  const dotInterval = setInterval(() => {
    if (liElements.length > 0) {
      const lastLi = liElements[liElements.length - 1];
      dotCount = (dotCount + 1) % 4;
      lastLi.textContent = lastLi.textContent.replace(
        /\.*$/,
        ".".repeat(dotCount),
      );
    }
  }, 150);

  for (let i = 0; i < textEleArr.length; i++) {
    const randomDelay = getNewRandomDuration(100, 300);
    await new Promise((resolve) => setTimeout(resolve, randomDelay));

    if (liElements.length > 0) {
      markComplete(liElements[liElements.length - 1]);
    }

    dotCount = 0;
    const newLi = document.createElement("li");
    newLi.textContent = textEleArr[i];
    textUl.appendChild(newLi);
  }

  await new Promise((resolve) =>
    setTimeout(resolve, getNewRandomDuration(100, 300)),
  );
  clearInterval(dotInterval);
  markComplete(liElements[liElements.length - 1]);
}

await updateText();

setTimeout(() => {
  const bootOverlay = document.getElementById("boot-overlay");
  bootOverlay.style.opacity = "0";
  bootOverlay.style.visibility = "hidden";
}, 1000);

