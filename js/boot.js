const duration = 2500;

setTimeout(() => {
  const loader = document.getElementById("boot-overlay");
  loader.classList.add("hidden");

  loader.addEventListener("transitionend", () => {
    loader.remove();
  })

}, duration);


