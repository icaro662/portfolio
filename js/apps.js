const app = document.querySelector(".desktop-app");
const taskbarOpenApps = document.getElementById("taskbar-open-apps");

const appIcon = app.querySelector("img");
const appName = app.querySelector("p");
const appId = app.id;   

try {
    app.addEventListener("mousedown", (event) => {
        const offsetX = event.clientX - app.offsetLeft;
        const offsetY = event.clientY - app.offsetTop;

        function onMouseMove(event) {
            app.style.left = `${event.clientX - offsetX}px`;
            app.style.top = `${event.clientY - offsetY}px`;
        }

        function onMouseUp() {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        }

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    });

    app.addEventListener("dblclick", () => {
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
                  <!-- Edges -->
                  </div>
            <div class="resize-handle n" data-dir="n"></div>
            <div class="resize-handle s" data-dir="s"></div>
            <div class="resize-handle e" data-dir="e"></div>
            <div class="resize-handle w" data-dir="w"></div>

            <!-- Corners -->
            <div class="resize-handle ne" data-dir="ne"></div>
            <div class="resize-handle nw" data-dir="nw"></div>
            <div class="resize-handle se" data-dir="se"></div>
            <div class="resize-handle sw" data-dir="sw"></div>
        `;

        const header = windowElement.querySelector(".window-header");
            
        header.addEventListener("mousedown", (event) => {
            const offsetX = event.clientX - windowElement.offsetLeft;
            const offsetY = event.clientY - windowElement.offsetTop;

            function onMouseMove(event) {
                windowElement.style.left = `${event.clientX - offsetX}px`;
                windowElement.style.top = `${event.clientY - offsetY}px`;
            }

            function onMouseUp() {
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            }

            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        });

        
        
        const taskbarAppItem = document.createElement("li");
        taskbarAppItem.classList.add("taskbar-open-app-active");
        taskbarAppItem.innerHTML = `
        <img src="${appIcon.src}" alt="${appName.textContent}" width="16" height="16">
            <span>${appName.textContent}</span>
        `;
        taskbarOpenApps.appendChild(taskbarAppItem);

        taskbarAppItem.addEventListener("click", () => {
            if (windowElement.style.display === "none") {
                windowElement.style.display = "block";
            } else {
                windowElement.style.display = "none";
            }
        });

        const closeButton = windowElement.querySelector(".window-close");
        closeButton.addEventListener("click", () => {
            windowElement.remove();
            taskbarAppItem.remove();
        });

        document.getElementById("desktop").appendChild(windowElement);
    });
} catch (error) {
    console.error("Error adding click event listener:", error);
}