const app = document.querySelector(".desktop-app");

const appIcon = app.querySelector("img");
const appName = app.querySelector("p");
const appId = app.id;

try {
    app.addEventListener("click", () => {
        console.log("clicked");

        const windowElement = document.createElement("div");
        windowElement.classList.add("window");
        windowElement.innerHTML = `
            <div class="window-header">
                <div class="windowHeader-info-container">
                    <img src="${appIcon.src}" alt="${appName.textContent}" class="window-icon" width="16" height="16">
                    <span class="window-title">${appName.textContent}</span>
                </div>
                <button class="window-close">X</button>
            </div>
            <div class="window-content-outer-frame">
                <div class="window-content-inner-frame">
                    <div class="window-content">
                        <p>This is the content of the ${appName.textContent} window.</p>
                    </div>
                </div>
            </div>
        `;

        const header = windowElement.querySelector(".window-header");

        console.log("Header element:", header);
        console.log(`
            Window element position: left=${windowElement.offsetLeft}, top=${windowElement.offsetTop}`);

        header.addEventListener("mousedown", (event) => {
            const offsetX = event.clientX - windowElement.offsetLeft;
            const offsetY = event.clientY - windowElement.offsetTop;

            function onMouseMove(event) {
                windowElement.style.left = `${event.clientX - offsetX}px`;
                windowElement.style.top = `${event.clientY - offsetY}px`;

                 console.log(`Window element position: left=${windowElement.offsetLeft}, top=${windowElement.offsetTop}`);
                 console.log(`Mouse position: clientX=${event.clientX}, clientY=${event.clientY}`);
            }

            function onMouseUp() {
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            }

            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        });

        const closeButton = windowElement.querySelector(".window-close");
        closeButton.addEventListener("click", () => {
            windowElement.remove();
        });

        document.getElementById("desktop").appendChild(windowElement);
    });
} catch (error) {
    console.error("Error adding click event listener:", error);
}