const app = document.querySelector(".desktop-app");
const appIcon = app.querySelector("img");
const appName = app.querySelector("p");
const appId = app.id;

try {
    app.addEventListener("click", () => {
        console.log("clicked");

        const windowElement = document.createElement("div");
        windowElement.classList.add("window");
        windowElement.setAttribute("draggable", "true");
        windowElement.innerHTML = `
            <div class="window-header">
                <span class="window-title">${appName.textContent}</span>
                <button class="window-close">X</button>
            </div>
            <div class="window-content">
                <p>This is the content of the ${appName.textContent} window.</p>
            </div>
        `;

        const closeButton = windowElement.querySelector(".window-close");
        closeButton.addEventListener("click", () => {
            windowElement.remove();
        });

        document.getElementById("desktop").appendChild(windowElement);
    });
} catch (error) {
    console.error("Error adding click event listener:", error);
}