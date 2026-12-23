const { app, BrowserWindow } = require("electron");

function createWindow() {
    const window = new BrowserWindow();
    window.loadFile("index.html");
}

app.whenReady()
    .then(createWindow);